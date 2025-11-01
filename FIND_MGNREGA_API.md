# How to Get Real MGNREGA Data from data.gov.in

## 🔍 Step-by-Step Guide

### Step 1: Find the MGNREGA Dataset

1. Go to **https://data.gov.in**
2. Search for **"MGNREGA"** or **"Mahatma Gandhi National Rural Employment Guarantee Act"**
3. Browse the search results to find relevant datasets

### Step 2: Get the Resource ID

1. Click on a dataset that looks relevant (e.g., "MGNREGA Monthly Performance")
2. Scroll down to find the **"Resource"** section or **"API"** section
3. Look for:
   - **Resource ID** (a long alphanumeric string)
   - **API Endpoint URL**
   - Example format: `https://api.data.gov.in/resource/xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx`

### Step 3: Find Popular MGNREGA Resources

Try searching for these specific datasets:
- **"MGNREGA Monthly Performance Data"**
- **"MGNREGA District-wise Data"**
- **"MGNREGA Work Completion"**
- **"MGNREGA Person Days Generated"**

### Step 4: Get Your API Key (if needed)

1. Go to **https://data.gov.in/user/register** (if not registered)
2. Login to your account
3. Go to **"My Account"** → **"API Keys"**
4. Generate or copy your API key

**Note**: Some datasets are public and don't require API keys, but having one increases rate limits.

### Step 5: Test the API Endpoint

Test the API directly in your browser or using curl:

```bash
# Replace RESOURCE_ID with actual resource ID
# Replace YOUR_API_KEY with your API key
curl "https://api.data.gov.in/resource/RESOURCE_ID?api-key=YOUR_API_KEY&format=json&limit=5"
```

Example:
```bash
curl "https://api.data.gov.in/resource/abc123-def456-ghi789?api-key=579b464db66ec23bdd000001ef6b62f0e1dd4b2875bce2c7e4bb996c&format=json&limit=5"
```

### Step 6: Check the Response Structure

The API will return JSON. Check:
- Field names (might be `state_name`, `State`, `STATE`, etc.)
- Data format (dates, numbers)
- Available filters

Example response structure:
```json
{
  "records": [
    {
      "state_name": "Madhya Pradesh",
      "district_name": "Bhopal",
      "total_workers": 5000,
      "person_days": 45000,
      ...
    }
  ]
}
```

### Step 7: Update Your Configuration

1. Open `server/.env` file
2. Add the Resource ID:
   ```env
   MGNREGA_RESOURCE_ID=your-actual-resource-id-here
   ```

3. Update the API key if needed:
   ```env
   API_KEY=your-api-key-here
   ```

### Step 8: Restart Your Server

```bash
# Stop the server (Ctrl+C)
# Restart it
npm run dev
```

## 📋 Common MGNREGA Dataset URLs

Try visiting these URLs directly to find resource IDs:

1. **https://data.gov.in/catalog/mahatma-gandhi-national-rural-employment-guarantee-act-mgnrega**
2. **https://data.gov.in/search?keywords=MGNREGA**
3. **https://data.gov.in/datasets?search_api_views_fulltext=MGNREGA**

## 🔧 Alternative: Use Catalog API

You can also search for resources programmatically:

```bash
curl "https://api.data.gov.in/catalog?resource=mgnrega&api-key=YOUR_API_KEY&format=json"
```

## ⚠️ Important Notes

1. **Field Names Vary**: Different datasets use different field names:
   - `state` vs `state_name` vs `State`
   - `district` vs `district_name` vs `District`
   - Check the actual API response

2. **Filter Syntax**: data.gov.in uses different filter formats:
   - `filters[state_name]=Madhya Pradesh`
   - `filters[state]=Madhya Pradesh`
   - Try both formats

3. **Date Formats**: Monthly data might be in different formats:
   - `2024-01`, `Jan-2024`, `2024-01-01`
   - You may need to transform dates

4. **Rate Limits**: Free API keys have rate limits. Consider caching.

## 🐛 Troubleshooting

**"Resource not found" error:**
- Double-check the Resource ID
- Try accessing the resource URL directly in browser

**"Invalid API key" error:**
- Verify your API key is correct
- Some resources don't require API keys (remove the api-key parameter)

**Empty results:**
- Check if filters are correct
- Verify state/district names match exactly (case-sensitive)
- Try without filters first to see all data

**CORS errors:**
- This shouldn't happen since you're calling from the backend
- If it does, check your backend CORS configuration

## ✅ Quick Test

Once you have the Resource ID, test it:

```bash
# Replace RESOURCE_ID
curl "http://localhost:5000/api/fetch?state=Madhya%20Pradesh&district=Bhopal"
```

If you see real data instead of mock data, you're successful!

## 📞 Need Help?

1. Visit data.gov.in documentation
2. Check the dataset page for API documentation
3. Contact data.gov.in support if needed
