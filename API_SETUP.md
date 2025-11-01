# API Key Setup Guide

## 🔑 Your API Key

You've provided an API key for **PMMY (Pradhan Mantri Mudra Yojana)** data:
```
579b464db66ec23bdd000001ef6b62f0e1dd4b2875bce2c7e4bb996c
```

## ⚠️ Important Note

This API key is for **PMMY data**, but your project is set up for **MGNREGA data**. 

**Option 1**: Use this API key if you want to switch to PMMY data (requires code changes)
**Option 2**: Get a new API key specifically for MGNREGA data from data.gov.in

## 📝 How to Add API Key

### Step 1: Create `.env` file
1. Go to `server/` folder
2. Copy `env.example` to `.env`:
   ```bash
   # Windows PowerShell
   Copy-Item env.example .env
   
   # Mac/Linux
   cp env.example .env
   ```

### Step 2: Add Your API Key
Open `server/.env` and update:
```env
API_KEY=579b464db66ec23bdd000001ef6b62f0e1dd4b2875bce2c7e4bb996c
```

### Step 3: Get Correct MGNREGA Resource ID

1. Visit: https://data.gov.in/catalog/mahatma-gandhi-national-rural-employment-guarantee-act-mgnrega
2. Find the specific dataset/resource you want
3. Look for the "Resource ID" or "API endpoint"
4. The resource ID might look like: `a1b2c3d4-e5f6-7890-abcd-ef1234567890`

### Step 4: Update API URL in `server/server.js`

Find this line (around line 45):
```javascript
const apiUrl = `${process.env.API_BASE_URL || 'https://api.data.gov.in'}/resource/mgnrega-data`;
```

Update it with the actual resource ID:
```javascript
const apiUrl = `${process.env.API_BASE_URL || 'https://api.data.gov.in'}/resource/YOUR_ACTUAL_RESOURCE_ID_HERE`;
```

## 🔍 How to Find MGNREGA Resource ID

1. Go to https://data.gov.in
2. Search for "MGNREGA"
3. Click on the dataset you want
4. Look for "API" or "Resource" section
5. Copy the Resource ID
6. The API URL format is usually:
   ```
   https://api.data.gov.in/resource/{resource-id}
   ```

## 🧪 Testing Your API Key

### Test 1: Test API Key with data.gov.in
```bash
# Test if API key works
curl "https://api.data.gov.in/resource/test-resource?api-key=579b464db66ec23bdd000001ef6b62f0e1dd4b2875bce2c7e4bb996c&format=json&limit=1"
```

### Test 2: Check in Browser
Visit:
```
https://api.data.gov.in/resource/YOUR_RESOURCE_ID?api-key=579b464db66ec23bdd000001ef6b62f0e1dd4b2875bce2c7e4bb996c&format=json&limit=5
```

Replace `YOUR_RESOURCE_ID` with actual resource ID from data.gov.in

## 📊 Current Configuration

Your `server/.env` should look like:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/mgnrega
API_KEY=579b464db66ec23bdd000001ef6b62f0e1dd4b2875bce2c7e4bb996c
API_BASE_URL=https://api.data.gov.in
NODE_ENV=development
```

## 🔄 If API Key Doesn't Work

The API key you provided might be:
1. **Dataset-specific**: Only works for PMMY, not MGNREGA
2. **Expired**: Check if it's still valid
3. **Wrong format**: Some APIs use different authentication

**Solution**: Register for a new API key specifically for MGNREGA:
1. Go to https://data.gov.in
2. Sign up / Login
3. Navigate to MGNREGA dataset
4. Click "Get API Key" or similar
5. Copy the new API key

## ✅ Verification

After adding the API key:

1. Start your server:
   ```bash
   cd server
   npm run dev
   ```

2. Check console for errors:
   - ✅ No errors = API key is being used
   - ❌ "Invalid API key" = Need to verify/update key

3. Test endpoint:
   ```
   http://localhost:5000/api/fetch?state=Madhya%20Pradesh&district=Bhopal
   ```

## 🛠️ Alternative: Using PMMY Data

If you want to use the PMMY API key you provided, you'll need to:

1. Find the PMMY resource ID from data.gov.in
2. Update the API endpoint in `server/server.js`
3. Modify the data parsing logic to match PMMY data structure
4. Update frontend to display PMMY-specific fields

Would you like help switching to PMMY data instead of MGNREGA?

## 📚 Resources

- data.gov.in API Documentation: https://data.gov.in/api-documentation
- MGNREGA Dataset: https://data.gov.in/catalog/mahatma-gandhi-national-rural-employment-guarantee-act-mgnrega
- API Key Management: Check your account dashboard on data.gov.in
