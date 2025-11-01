# Our Voice, Our Rights - MGNREGA Performance Dashboard

A full-stack web application that displays monthly performance metrics of districts in the MGNREGA (Mahatma Gandhi National Rural Employment Guarantee Act) program using data from data.gov.in API.

## 🎯 Features

- **State & District Selection**: Choose from all Indian states and their districts
- **Auto Location Detection**: Automatically detect user location using browser geolocation
- **Performance Metrics**: View comprehensive metrics including:
  - Total Workers
  - Person Days
  - Expenditure
  - Works Completed
- **Visual Charts**: Interactive charts using Recharts:
  - Bar charts for Workers and Expenditure
  - Line charts for Person Days trends
- **Monthly Comparison**: Compare performance across months
- **Data Caching**: MongoDB caching for faster load times and fallback when API is unavailable
- **Mobile-Friendly**: Responsive design optimized for mobile devices
- **Low-Literacy Design**: Large icons, simple language, color coding (green = improvement, red = decline)

## 🏗️ Architecture

- **Frontend**: React 18 + Tailwind CSS
- **Backend**: Node.js + Express
- **Database**: MongoDB (for caching API responses)
- **Charts**: Recharts
- **HTTP Client**: Axios

## 📁 Project Structure

```
bharat_build/
├── client/                 # React frontend
│   ├── public/
│   ├── src/
│   │   ├── components/    # React components
│   │   │   ├── Dashboard.js
│   │   │   ├── MetricCard.js
│   │   │   ├── WorkersChart.js
│   │   │   ├── PersonDaysChart.js
│   │   │   ├── ExpenditureChart.js
│   │   │   ├── LoadingSpinner.js
│   │   │   └── ErrorMessage.js
│   │   ├── App.js
│   │   ├── App.css
│   │   ├── index.js
│   │   └── index.css
│   ├── package.json
│   ├── tailwind.config.js
│   └── postcss.config.js
├── server/                # Express backend
│   ├── server.js          # Main server file
│   └── package.json
├── package.json           # Root package.json
├── .gitignore
└── README.md
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- MongoDB (running locally or MongoDB Atlas connection string)

### Installation

1. **Clone or navigate to the project directory**
   ```bash
   cd bharat_build
   ```

2. **Install all dependencies**
   ```bash
   npm run install-all
   ```
   
   Or manually:
   ```bash
   npm install
   cd server && npm install
   cd ../client && npm install
   cd ..
   ```

3. **Set up environment variables**
   
   Create `server/.env` file:
   ```env
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/mgnrega
   API_KEY=your_data_gov_in_api_key_here
   API_BASE_URL=https://api.data.gov.in
   NODE_ENV=development
   ```
   
   > **Note**: If you don't have a MongoDB instance, you can use MongoDB Atlas (free tier) and update `MONGODB_URI` with your connection string.

4. **Start MongoDB** (if running locally)
   ```bash
   # On Windows (if MongoDB is installed as a service, it should start automatically)
   # On Mac/Linux
   mongod
   ```

5. **Run the application**
   
   **Option 1: Run both frontend and backend together**
   ```bash
   npm run dev
   ```
   
   **Option 2: Run separately**
   
   Terminal 1 (Backend):
   ```bash
   cd server
   npm run dev
   ```
   
   Terminal 2 (Frontend):
   ```bash
   cd client
   npm start
   ```

6. **Access the application**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:5000
   - Health Check: http://localhost:5000/api/health

## 📡 API Endpoints

### 1. Fetch MGNREGA Data
```
GET /api/fetch?state=Madhya%20Pradesh&district=Bhopal
```
Returns MGNREGA performance data for the specified state and district.

**Response:**
```json
{
  "success": true,
  "data": {
    "records": [
      {
        "month": "Jan",
        "totalWorkers": 2500,
        "personDays": 45000,
        "expenditure": 2500000,
        "worksCompleted": 15
      }
    ]
  },
  "source": "api" | "cache" | "mock",
  "state": "Madhya Pradesh",
  "district": "Bhopal"
}
```

### 2. Get Districts List
```
GET /api/districts?state=Madhya%20Pradesh
```
Returns list of districts for a given state.

**Response:**
```json
{
  "success": true,
  "districts": ["Bhopal", "Indore", "Gwalior", ...]
}
```

### 3. Health Check
```
GET /api/health
```
Returns server status.

## 🔧 Configuration

### API Key Setup

1. Visit [data.gov.in](https://data.gov.in)
2. Sign up and get your API key
3. Add it to `server/.env` as `API_KEY`

**Note**: If the API key is not available, the application will use mock data for demonstration purposes.

### MongoDB Setup

**Option 1: Local MongoDB**
- Install MongoDB locally
- Use connection string: `mongodb://localhost:27017/mgnrega`

**Option 2: MongoDB Atlas (Cloud)**
- Sign up at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
- Create a free cluster
- Get connection string
- Update `MONGODB_URI` in `server/.env`

## 🏗️ Building for Production

### Build Frontend

```bash
cd client
npm run build
```

This creates an optimized production build in `client/build/` directory.

### Build Backend

```bash
cd server
npm install --production
```

## 🚀 Deployment

### Deploy Frontend (Vercel)

1. **Install Vercel CLI**
   ```bash
   npm i -g vercel
   ```

2. **Deploy**
   ```bash
   cd client
   vercel
   ```

   Or connect your GitHub repo to Vercel dashboard for automatic deployments.

3. **Update API URL**
   - Set environment variable `REACT_APP_API_URL` to your backend URL in Vercel dashboard

### Deploy Backend (Render/Railway/Heroku)

1. **Prepare for deployment**
   - Ensure `server/package.json` has a `start` script
   - Set environment variables in your hosting platform dashboard

2. **Deploy on Render**
   - Connect your GitHub repository
   - Create a new Web Service
   - Set build command: `cd server && npm install`
   - Set start command: `cd server && npm start`
   - Add environment variables:
     - `PORT` (usually auto-set)
     - `MONGODB_URI`
     - `API_KEY`
     - `API_BASE_URL`
     - `NODE_ENV=production`

3. **Update CORS** (if needed)
   - Update CORS settings in `server/server.js` to allow your frontend domain

### Alternative: Full Stack on Render

You can deploy both frontend and backend on Render:

1. **Backend Service**
   - Build: `cd server && npm install`
   - Start: `cd server && npm start`

2. **Frontend Static Site**
   - Build: `cd client && npm install && npm run build`
   - Publish: `client/build`

## 🔒 Environment Variables

### Backend (`server/.env`)
- `PORT`: Server port (default: 5000)
- `MONGODB_URI`: MongoDB connection string
- `API_KEY`: data.gov.in API key (optional)
- `API_BASE_URL`: API base URL (default: https://api.data.gov.in)
- `NODE_ENV`: Environment (development/production)

### Frontend (Build-time)
- `REACT_APP_API_URL`: Backend API URL (default: http://localhost:5000)

## 🎨 Design Features

- **Low-Literacy Friendly**:
  - Large icons (👥, 📅, 💰, 🏗️)
  - Simple language ("Money Spent", "People Worked")
  - Color-coded trends (green = up, red = down)
  - Large touch targets for mobile

- **Responsive Design**:
  - Mobile-first approach
  - Adaptive layouts for tablet and desktop
  - Touch-friendly interface

## 🐛 Troubleshooting

### MongoDB Connection Issues
- Ensure MongoDB is running locally
- Check connection string format
- Verify network access for Atlas connections

### API Not Working
- Check API key in `.env`
- Verify API endpoint URL
- Application will fallback to cached/mock data

### CORS Errors
- Update CORS settings in `server/server.js`
- Add your frontend domain to allowed origins

### Build Errors
- Clear `node_modules` and reinstall
- Check Node.js version (v14+)
- Verify all environment variables are set

## 📝 Notes

- The application uses mock data when the API is unavailable
- Data is cached for 24 hours in MongoDB
- Geolocation requires HTTPS in production (or localhost for development)
- All Indian states and major districts are pre-configured

## 🤝 Contributing

Feel free to submit issues and enhancement requests!

## 📄 License

MIT License - feel free to use this project for learning and development.

## 🙏 Acknowledgments

- Data sourced from [data.gov.in](https://data.gov.in)
- Built with React, Node.js, MongoDB, and Tailwind CSS
