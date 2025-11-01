const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const axios = require('axios');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
// CORS configuration - allows all origins in development, restrict in production
app.use(cors({
  origin: process.env.NODE_ENV === 'production' 
    ? process.env.FRONTEND_URL || ['https://mgnrega-dashboard.vercel.app', 'http://localhost:3000']
    : '*',
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS']
}));
app.use(express.json());

// MongoDB Connection
mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/mgnrega', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log('✅ MongoDB Connected'))
.catch(err => {
  console.warn('⚠️ MongoDB Connection Error:', err);
  console.log('Continuing without caching...');
});

// MongoDB Schema for caching API responses
const mgnregaDataSchema = new mongoose.Schema({
  state: String,
  district: String,
  data: Object,
  lastUpdated: { type: Date, default: Date.now },
  expiresAt: { type: Date, default: () => new Date(Date.now() + 24 * 60 * 60 * 1000) } // 24 hours
}, { timestamps: true });

const MgnregaData = mongoose.model('MgnregaData', mgnregaDataSchema);

// Helper function to fetch from data.gov.in API
async function fetchFromAPI(state, district) {
  try {
    const apiKey = process.env.API_KEY || '';
    const resourceId = process.env.MGNREGA_RESOURCE_ID || 'YOUR_RESOURCE_ID_HERE';
    
    // data.gov.in API endpoint format
    const apiUrl = `${process.env.API_BASE_URL || 'https://api.data.gov.in'}/resource/${resourceId}`;
    
    // Build filters based on API documentation
    const params = {
      'api-key': apiKey,
      'format': 'json',
      'limit': 1000
    };

    // Add filters for state and district
    if (state) {
      params['filters[state_name]'] = state;
      // Try both field names as backup
      params['filters[state]'] = state;
    }
    if (district) {
      params['filters[district_name]'] = district;
      params['filters[district]'] = district;
    }

    console.log(`Fetching from API: ${apiUrl}`);
    console.log(`Params:`, { ...params, 'api-key': '[HIDDEN]' });

    const response = await axios.get(apiUrl, { 
      params,
      timeout: 15000,
      headers: {
        'Accept': 'application/json'
      }
    });

    console.log('API Response received:', {
      status: response.status,
      hasRecords: response.data?.records?.length > 0,
      recordCount: response.data?.records?.length || 0,
      dataType: typeof response.data,
      isArray: Array.isArray(response.data),
      firstRecord: response.data?.records?.[0] || response.data?.[0] || null
    });

    // Transform API response to our expected format
    let records = [];
    if (response.data && response.data.records) {
      records = response.data.records;
      console.log(`Found ${records.length} records in response.data.records`);
    } else if (Array.isArray(response.data)) {
      records = response.data;
      console.log(`Found ${records.length} records in array response`);
    } else if (response.data) {
      records = [response.data];
      console.log('Using single record response');
    }
    
    // Log the records we found
    if (records.length === 0) {
      console.log('No records found for:', { state, district });
      // Try alternate field names if no records found
      if (state) {
        delete params['filters[state_name]'];
        params['filters[state]'] = state;
        const altResponse = await axios.get(apiUrl, { params, timeout: 15000 });
        if (altResponse.data?.records?.length > 0) {
          records = altResponse.data.records;
          console.log(`Found ${records.length} records using alternate state field`);
        }
      }
    } else {
      console.log('Found records:', {
        count: records.length,
        sampleFields: Object.keys(records[0])
      });
    }

    // Transform records to match our frontend format
    const transformedRecords = records.map(record => {
      // Handle different field name variations from data.gov.in API
      return {
        month: record.month || record.month_name || record.Month || 
               record.date?.substring(5, 7) || new Date().getMonth() + 1,
        state: record.state || record.state_name || record.State || 
               record.STATE || state,
        district: record.district || record.district_name || record.District || 
                  record.DISTRICT || district,
        totalWorkers: parseInt(record.total_workers || record.totalWorkers || 
                      record.workers || record.Total_Workers || record.workforce || 0),
        personDays: parseInt(record.person_days || record.personDays || 
                    record.Person_Days || record.days || record.workdays || 0),
        expenditure: parseInt(record.expenditure || record.Expenditure || 
                     record.amount || record.funds || record.total_expenditure || 0),
        worksCompleted: parseInt(record.works_completed || record.worksCompleted || 
                        record.Works_Completed || record.completed_works || record.works || 0)
      };
    });

    return {
      records: transformedRecords,
      total: transformedRecords.length
    };

  } catch (error) {
    console.error('API Fetch Error Details:', {
      message: error.message,
      response: error.response?.data,
      status: error.response?.status,
      url: error.config?.url
    });
    throw error;
  }
}

// Helper function to get cached data
async function getCachedData(state, district) {
  try {
    const cached = await MgnregaData.findOne({
      state: state,
      district: district,
      expiresAt: { $gt: new Date() }
    }).sort({ lastUpdated: -1 });

    return cached ? cached.data : null;
  } catch (error) {
    console.error('Cache Read Error:', error.message);
    return null;
  }
}

// Helper function to save data to cache
async function saveToCache(state, district, data) {
  try {
    await MgnregaData.findOneAndUpdate(
      { state, district },
      { 
        state, 
        district, 
        data, 
        lastUpdated: new Date(),
        expiresAt: new Date(Date.now() + 24 * 60 * 60 * 1000)
      },
      { upsert: true, new: true }
    );
  } catch (error) {
    console.error('Cache Save Error:', error.message);
  }
}

// Route 1: Fetch MGNREGA data (fresh or cached)
app.get('/api/fetch', async (req, res) => {
  try {
    const { state, district } = req.query;

    if (!state || !district) {
      return res.status(400).json({ 
        error: 'State and district parameters are required' 
      });
    }

    let data = null;
    let source = 'api'; // Default to trying API first

    // Clear old cached data (older than 1 hour)
    try {
      await MgnregaData.deleteMany({
        state,
        district,
        lastUpdated: { $lt: new Date(Date.now() - 60 * 60 * 1000) }
      });
    } catch (error) {
      console.error('Failed to clear old cache:', error);
    }

    // Always try to fetch fresh data from API first
    try {
      console.log(`🔄 Fetching fresh data from API for ${state}/${district}...`);
      const apiData = await fetchFromAPI(state, district);
      console.log('API Response Summary:', {
        state,
        district,
        hasData: !!apiData,
        recordCount: apiData?.records?.length || 0,
        responseData: apiData
      });

      // Check if API returned valid data with records
      if (apiData && apiData.records && apiData.records.length > 0) {
        data = apiData;
        source = 'api';
        console.log(`✅ Got live API data for ${state}/${district}`);
        // Save to cache for future use
        await saveToCache(state, district, data);
      } else {
        // API returned empty or invalid data, try cache
        console.log(`⚠️ API returned no data for ${state}/${district}, trying cache...`);
        data = await getCachedData(state, district);
        if (!data || !data.records || data.records.length === 0) {
          console.log(`❌ No cached data for ${state}/${district}, using mock data`);
          data = generateMockData(state, district);
          source = 'mock';
        } else {
          console.log(`📦 Using cached data for ${state}/${district} (cache age: ${(Date.now() - new Date(data.lastUpdated).getTime()) / 1000 / 60} minutes)`);
          source = 'cache';
        }
      }
    } catch (apiError) {
      console.log('API unavailable, trying cache...');
      // API failed, try cache
      data = await getCachedData(state, district);
      if (!data || !data.records || data.records.length === 0) {
        // Return mock data if both API and cache fail
        data = generateMockData(state, district);
        source = 'mock';
      } else {
        source = 'cache';
      }
    }

    // Log the data source clearly
    console.log(`Data source for ${state}/${district}: ${source.toUpperCase()}`);
    if (source === 'mock') {
      console.log('WARNING: Returning mock data - no real data available');
    }

    res.json({
      success: true,
      data: data,
      source: source,
      state: state,
      district: district,
      isMockData: source === 'mock'
    });

  } catch (error) {
    console.error('Fetch Error:', error);
    res.status(500).json({ 
      error: 'Failed to fetch data',
      message: error.message 
    });
  }
});

// Route 2: Get list of districts for a state
app.get('/api/districts', async (req, res) => {
  try {
    const { state } = req.query;

    if (!state) {
      return res.status(400).json({ 
        error: 'State parameter is required' 
      });
    }

    // In a real scenario, you'd fetch this from the API
    // For now, returning a comprehensive list of districts by state
    const districts = getDistrictsByState(state);
    
    res.json({
      success: true,
      districts: districts
    });

  } catch (error) {
    console.error('Districts Error:', error);
    res.status(500).json({ 
      error: 'Failed to fetch districts',
      message: error.message 
    });
  }
});

// Helper: Generate mock data for fallback
function generateMockData(state, district) {
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'];
  const records = months.map((month, index) => ({
    month: month,
    state: state,
    district: district,
    totalWorkers: Math.floor(Math.random() * 5000) + 1000,
    personDays: Math.floor(Math.random() * 50000) + 10000,
    expenditure: Math.floor(Math.random() * 5000000) + 1000000,
    worksCompleted: Math.floor(Math.random() * 50) + 10
  }));

  return {
    records: records,
    total: records.length
  };
}

// Helper: Get districts by state (comprehensive Indian districts)
function getDistrictsByState(state) {
  const stateDistricts = {
    'Madhya Pradesh': [
      'Bhopal', 'Indore', 'Gwalior', 'Jabalpur', 'Ujjain', 'Sagar', 'Rewa', 'Satna',
      'Ratlam', 'Dewas', 'Shivpuri', 'Chhindwara', 'Betul', 'Hoshangabad', 'Morena'
    ],
    'Maharashtra': [
      'Mumbai', 'Pune', 'Nagpur', 'Thane', 'Nashik', 'Aurangabad', 'Solapur', 'Amravati',
      'Kolhapur', 'Sangli', 'Satara', 'Jalgaon', 'Dhule', 'Latur', 'Ahmednagar'
    ],
    'Uttar Pradesh': [
      'Lucknow', 'Kanpur', 'Agra', 'Varanasi', 'Allahabad', 'Meerut', 'Ghaziabad',
      'Noida', 'Bareilly', 'Aligarh', 'Moradabad', 'Saharanpur', 'Gorakhpur', 'Mathura'
    ],
    'Bihar': [
      'Patna', 'Gaya', 'Bhagalpur', 'Muzaffarpur', 'Darbhanga', 'Arrah', 'Purnia',
      'Katihar', 'Sasaram', 'Chapra', 'Hajipur', 'Bettiah', 'Motihari', 'Siwan'
    ],
    'West Bengal': [
      'Kolkata', 'Howrah', 'Durgapur', 'Asansol', 'Siliguri', 'Bardhaman', 'Kharagpur',
      'Malda', 'Krishnanagar', 'Barasat', 'Alipurduar', 'Cooch Behar', 'Jalpaiguri'
    ],
    'Rajasthan': [
      'Jaipur', 'Jodhpur', 'Kota', 'Bikaner', 'Ajmer', 'Udaipur', 'Bhilwara',
      'Alwar', 'Bharatpur', 'Sikar', 'Pali', 'Nagaur', 'Jhalawar', 'Churu'
    ],
    'Gujarat': [
      'Ahmedabad', 'Surat', 'Vadodara', 'Rajkot', 'Bhavnagar', 'Jamnagar', 'Gandhinagar',
      'Anand', 'Mehsana', 'Bharuch', 'Junagadh', 'Palanpur', 'Patan', 'Bhuj'
    ],
    'Karnataka': [
      'Bangalore', 'Mysore', 'Hubli', 'Mangalore', 'Belgaum', 'Gulbarga', 'Davangere',
      'Shimoga', 'Bijapur', 'Raichur', 'Tumkur', 'Bellary', 'Udupi', 'Hassan'
    ],
    'Tamil Nadu': [
      'Chennai', 'Coimbatore', 'Madurai', 'Tiruchirappalli', 'Salem', 'Tirunelveli',
      'Erode', 'Vellore', 'Thanjavur', 'Dindigul', 'Kanchipuram', 'Nellai', 'Tuticorin'
    ],
    'Andhra Pradesh': [
      'Visakhapatnam', 'Vijayawada', 'Guntur', 'Nellore', 'Kurnool', 'Rajahmundry',
      'Tirupati', 'Kadapa', 'Anantapur', 'Eluru', 'Ongole', 'Chittoor', 'Srikakulam'
    ]
  };

  return stateDistricts[state] || [];
}

// Health check route
app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'ok', 
    message: 'MGNREGA API Server is running',
    timestamp: new Date().toISOString()
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
  console.log(`📍 Health check: http://localhost:${PORT}/api/health`);
});
