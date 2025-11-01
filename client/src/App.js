import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Dashboard from './components/Dashboard';
import LoadingSpinner from './components/LoadingSpinner';
import ErrorMessage from './components/ErrorMessage';
import './App.css';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000';

// Indian states list
const INDIAN_STATES = [
  'Andhra Pradesh', 'Arunachal Pradesh', 'Assam', 'Bihar', 'Chhattisgarh',
  'Goa', 'Gujarat', 'Haryana', 'Himachal Pradesh', 'Jharkhand',
  'Karnataka', 'Kerala', 'Madhya Pradesh', 'Maharashtra', 'Manipur',
  'Meghalaya', 'Mizoram', 'Nagaland', 'Odisha', 'Punjab',
  'Rajasthan', 'Sikkim', 'Tamil Nadu', 'Telangana', 'Tripura',
  'Uttar Pradesh', 'Uttarakhand', 'West Bengal'
];

function App() {
  const [state, setState] = useState('Madhya Pradesh');
  const [district, setDistrict] = useState('');
  const [districts, setDistricts] = useState([]);
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [locationError, setLocationError] = useState(null);

  // Fetch districts when state changes
  useEffect(() => {
    if (state) {
      fetchDistricts(state);
    }
  }, [state]);

  // Fetch data when both state and district are selected
  useEffect(() => {
    if (state && district) {
      fetchData(state, district);
    }
  }, [state, district]);

  const fetchDistricts = async (selectedState) => {
    try {
      setLoading(true);
      setError(null);
      const response = await axios.get(`${API_BASE_URL}/api/districts`, {
        params: { state: selectedState }
      });
      if (response.data.success) {
        setDistricts(response.data.districts || []);
        // Reset district selection
        setDistrict('');
      }
    } catch (err) {
      console.error('Error fetching districts:', err);
      setError('Failed to load districts. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const fetchData = async (selectedState, selectedDistrict) => {
    try {
      setLoading(true);
      setError(null);
      const response = await axios.get(`${API_BASE_URL}/api/fetch`, {
        params: {
          state: selectedState,
          district: selectedDistrict
        }
      });
      if (response.data.success) {
        // Check if data has records
        if (response.data.data && response.data.data.records && response.data.data.records.length > 0) {
          setData(response.data);
        } else {
          // Data exists but no records - should fallback to mock, but if not, show error
          setError('No data available for selected location. Showing demo data.');
          // Still set data so mock data can be displayed
          setData(response.data);
        }
      } else {
        setError('Failed to load data. Please try again.');
      }
    } catch (err) {
      console.error('Error fetching data:', err);
      setError('Data temporarily unavailable. Please try again later.');
      // Try to use cached/mock data if available
      setData({ source: 'error', records: [] });
    } finally {
      setLoading(false);
    }
  };

  const handleDetectLocation = () => {
    if (!navigator.geolocation) {
      setLocationError('Geolocation is not supported by your browser.');
      return;
    }

    setLocationError(null);
    navigator.geolocation.getCurrentPosition(
      async (position) => {
        try {
          const { latitude, longitude } = position.coords;
          // Reverse geocoding to get state and district
          // For demo, using a simple approximation
          // In production, use a geocoding API
          const response = await axios.get(
            `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${latitude}&longitude=${longitude}&localityLanguage=en`
          );
          
          const locationData = response.data;
          const detectedState = locationData.principalSubdivision || '';
          const detectedDistrict = locationData.locality || locationData.city || '';

          if (detectedState) {
            // Try to match state name
            const matchedState = INDIAN_STATES.find(s => 
              s.toLowerCase().includes(detectedState.toLowerCase()) ||
              detectedState.toLowerCase().includes(s.toLowerCase())
            );
            
            if (matchedState) {
              setState(matchedState);
              // Fetch districts first, then match
              try {
                const distResponse = await axios.get(`${API_BASE_URL}/api/districts`, {
                  params: { state: matchedState }
                });
                if (distResponse.data.success && distResponse.data.districts) {
                  const availableDistricts = distResponse.data.districts;
                  const matchedDistrict = availableDistricts.find(d => 
                    d.toLowerCase().includes(detectedDistrict.toLowerCase()) ||
                    detectedDistrict.toLowerCase().includes(d.toLowerCase())
                  );
                  if (matchedDistrict) {
                    setDistrict(matchedDistrict);
                  } else {
                    setLocationError(`District detected as "${detectedDistrict}" but not found in list. Please select manually.`);
                  }
                }
              } catch (distErr) {
                console.error('Error fetching districts for location:', distErr);
              }
            } else {
              setLocationError(`Could not detect your state. Please select manually.`);
            }
          }
        } catch (err) {
          console.error('Geocoding error:', err);
          setLocationError('Could not detect location. Please select manually.');
        }
      },
      (error) => {
        setLocationError('Location access denied. Please select manually.');
        console.error('Geolocation error:', error);
      }
    );
  };

  return (
    <div className="App min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-gradient-to-r from-green-600 to-green-700 text-white shadow-lg">
        <div className="container mx-auto px-4 py-6">
          <h1 className="text-3xl md:text-4xl font-bold text-center mb-2">
            Our Voice, Our Rights
          </h1>
          <p className="text-center text-green-100 text-lg md:text-xl">
            MGNREGA Performance Dashboard
          </p>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        {/* Selection Section */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* State Selection */}
            <div>
              <label htmlFor="state" className="block text-sm font-semibold text-gray-700 mb-2">
                Select State
              </label>
              <select
                id="state"
                value={state}
                onChange={(e) => setState(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 text-base"
              >
                {INDIAN_STATES.map(s => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            </div>

            {/* District Selection */}
            <div>
              <label htmlFor="district" className="block text-sm font-semibold text-gray-700 mb-2">
                Select District
              </label>
              <select
                id="district"
                value={district}
                onChange={(e) => setDistrict(e.target.value)}
                disabled={!districts.length}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 text-base disabled:bg-gray-100 disabled:cursor-not-allowed"
              >
                <option value="">Select District</option>
                {districts.map(d => (
                  <option key={d} value={d}>{d}</option>
                ))}
              </select>
            </div>

            {/* Detect Location Button */}
            <div className="flex items-end">
              <button
                onClick={handleDetectLocation}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg transition duration-200 flex items-center justify-center gap-2"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                Detect My Location
              </button>
            </div>
          </div>

          {locationError && (
            <div className="mt-4 p-3 bg-yellow-100 border border-yellow-400 text-yellow-700 rounded-lg">
              {locationError}
            </div>
          )}
        </div>

        {/* Loading Spinner */}
        {loading && <LoadingSpinner />}

        {/* Error Message */}
        {error && !loading && <ErrorMessage message={error} />}

        {/* Dashboard */}
        {!loading && !error && data && data.data && data.data.records && data.data.records.length > 0 && (
          <Dashboard data={data.data} state={data.state} district={data.district} />
        )}

        {/* Empty State */}
        {!loading && !error && (!data || !data.data || !data.data.records || data.data.records.length === 0) && state && district && (
          <div className="bg-white rounded-lg shadow-md p-8 text-center">
            <p className="text-gray-500 text-lg">No data available. The backend should return mock data. Check console for errors.</p>
            <p className="text-gray-400 text-sm mt-2">Refresh the page or try selecting again.</p>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-gray-800 text-white mt-12 py-6">
        <div className="container mx-auto px-4 text-center">
          <p className="text-sm">
            Data sourced from <a href="https://data.gov.in" target="_blank" rel="noopener noreferrer" className="underline">data.gov.in</a>
          </p>
          <p className="text-xs text-gray-400 mt-2">
            {data?.source && `Data source: ${data.source === 'api' ? 'Live API' : data.source === 'cache' ? 'Cached Data' : 'Demo Data'}`}
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
