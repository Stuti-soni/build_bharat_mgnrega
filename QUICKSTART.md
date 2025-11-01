# Quick Start Guide

## 🚀 Fast Setup (5 minutes)

### Step 1: Install Dependencies
```bash
npm run install-all
```

### Step 2: Set Up Environment
Copy the example env file:
```bash
# Windows PowerShell
Copy-Item server\env.example server\.env

# Mac/Linux
cp server/env.example server/.env
```

Edit `server/.env` and update:
- `MONGODB_URI` - Your MongoDB connection (or use local: `mongodb://localhost:27017/mgnrega`)
- `API_KEY` - Optional (app works with mock data without it)

### Step 3: Start MongoDB
If using local MongoDB:
```bash
# Windows: MongoDB should start automatically if installed as service
# Mac/Linux: 
mongod
```

Or use MongoDB Atlas (cloud) - update `MONGODB_URI` in `.env`

### Step 4: Run the Application
```bash
npm run dev
```

This starts:
- Backend: http://localhost:5000
- Frontend: http://localhost:3000

### Step 5: Open Browser
Navigate to http://localhost:3000

## 🎯 First Use

1. Select a state (e.g., "Madhya Pradesh")
2. Select a district (e.g., "Bhopal")
3. View the dashboard with charts and metrics

## 📝 Notes

- The app works with mock data if API is unavailable
- Data is cached in MongoDB for 24 hours
- Geolocation feature requires HTTPS in production (works on localhost)

## 🐛 Troubleshooting

**Port already in use?**
- Change `PORT` in `server/.env`

**MongoDB connection error?**
- Check if MongoDB is running
- Verify connection string in `.env`
- Or use MongoDB Atlas cloud service

**Frontend not loading?**
- Check if backend is running on port 5000
- Check browser console for errors

**API errors?**
- App will use cached/mock data as fallback
- Check `API_KEY` in `.env` if using real API
