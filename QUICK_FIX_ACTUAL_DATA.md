# Quick Guide: Get Actual MGNREGA Data

## 🎯 What You Need to Do (5 minutes)

### Step 1: Find the Resource ID

1. **Open your browser** and go to: **https://data.gov.in**
2. **Search** for: `MGNREGA` or `Mahatma Gandhi National Rural Employment Guarantee Act`
3. **Click** on any dataset result (e.g., "MGNREGA Monthly Performance")
4. **Scroll down** to find the "Resource" or "API" section
5. **Look for**:
   - A long string like: `a1b2c3d4-e5f6-7890-abcd-ef1234567890`
   - OR an API URL like: `https://api.data.gov.in/resource/abc123-def456-...`

### Step 2: Update Your .env File

1. **Open** `server/.env` file
2. **Replace** `YOUR_RESOURCE_ID_HERE` with the actual Resource ID you found
3. **Save** the file

Example:
```env
MGNREGA_RESOURCE_ID=a1b2c3d4-e5f6-7890-abcd-ef1234567890
```

### Step 3: Restart Your Server

1. **Stop** the server (press `Ctrl+C` in the terminal)
2. **Start** it again:
   ```bash
   npm run dev
   ```

### Step 4: Test It

1. **Refresh** your browser (http://localhost:3000)
2. **Select** a state and district
3. You should see **real data** instead of mock data!

## 📋 Direct Links to Try

Try these direct links to find Resource IDs:

1. **https://data.gov.in/catalog/mahatma-gandhi-national-rural-employment-guarantee-act-mgnrega**
2. **https://data.gov.in/search?keywords=MGNREGA**

## 🔍 Quick Search Method

If you can't find it easily:

1. Go to: **https://data.gov.in**
2. Click **"Advanced Search"** or use the search bar
3. Search: **"MGNREGA monthly"** or **"MGNREGA district"**
4. Look for datasets with **"API"** or **"Download"** buttons

## ⚠️ Important Notes

1. **Your API key might be for PMMY**, not MGNREGA. If the Resource ID doesn't work:
   - Try without the `api-key` parameter (some resources are public)
   - Or get a new API key from data.gov.in

2. **Field names might differ**. The API might use:
   - `state_name` instead of `state`
   - `district_name` instead of `district`
   - Different date formats

3. **If you see errors**, check the server console - I've added detailed logging to help debug.

## 🐛 Troubleshooting

**"Resource not found" error?**
- Double-check the Resource ID (must match exactly)
- Try accessing it directly: `https://api.data.gov.in/resource/YOUR_RESOURCE_ID?api-key=YOUR_KEY&format=json&limit=5`

**Still seeing mock data?**
- Check server console for errors
- Verify the Resource ID in `.env` file
- Make sure you restarted the server

**Need help?**
- Check `FIND_MGNREGA_API.md` for detailed instructions
- Look at server console logs - they show what's happening
