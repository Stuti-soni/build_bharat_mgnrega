# Project Summary: Our Voice, Our Rights

## 📋 Overview

This is a full-stack web application that displays MGNREGA (Mahatma Gandhi National Rural Employment Guarantee Act) performance metrics for Indian districts using data from data.gov.in.

## 🏗️ Architecture

### Frontend (`client/`)
- **Framework**: React 18
- **Styling**: Tailwind CSS
- **Charts**: Recharts (Bar & Line charts)
- **HTTP Client**: Axios
- **Location**: Browser Geolocation API

**Key Components:**
- `App.js` - Main application with state/district selection
- `Dashboard.js` - Main dashboard displaying metrics and charts
- `MetricCard.js` - Card component for key metrics
- `WorkersChart.js` - Bar chart for workers data
- `PersonDaysChart.js` - Line chart for person days
- `ExpenditureChart.js` - Bar chart for expenditure
- `LoadingSpinner.js` - Loading state component
- `ErrorMessage.js` - Error display component

### Backend (`server/`)
- **Framework**: Express.js
- **Database**: MongoDB (Mongoose)
- **Caching**: 24-hour cache with fallback to mock data
- **API Integration**: data.gov.in API

**Key Features:**
- Two main routes:
  - `/api/fetch` - Get MGNREGA data for state/district
  - `/api/districts` - Get districts list for a state
- MongoDB caching system
- Automatic fallback to mock data when API is unavailable
- Health check endpoint

## 📁 File Structure

```
bharat_build/
├── client/                          # React Frontend
│   ├── public/
│   │   └── index.html              # HTML template
│   ├── src/
│   │   ├── components/             # React components
│   │   │   ├── Dashboard.js
│   │   │   ├── MetricCard.js
│   │   │   ├── WorkersChart.js
│   │   │   ├── PersonDaysChart.js
│   │   │   ├── ExpenditureChart.js
│   │   │   ├── LoadingSpinner.js
│   │   │   └── ErrorMessage.js
│   │   ├── App.js                  # Main app component
│   │   ├── App.css                 # App styles
│   │   ├── index.js                # React entry point
│   │   └── index.css               # Global styles + Tailwind
│   ├── package.json                # Frontend dependencies
│   ├── tailwind.config.js          # Tailwind configuration
│   └── postcss.config.js           # PostCSS configuration
├── server/                          # Express Backend
│   ├── server.js                   # Main server file
│   ├── package.json                # Backend dependencies
│   └── env.example                 # Environment variables template
├── package.json                     # Root package.json
├── .gitignore                       # Git ignore rules
├── README.md                        # Main documentation
├── QUICKSTART.md                    # Quick start guide
├── DEPLOYMENT.md                    # Deployment instructions
└── PROJECT_SUMMARY.md               # This file
```

## 🎯 Key Features

### 1. State & District Selection
- Dropdown for all 28 Indian states
- Dynamic district loading based on selected state
- Pre-configured districts for major states

### 2. Auto Location Detection
- Uses browser Geolocation API
- Reverse geocoding to identify state and district
- Graceful fallback to manual selection

### 3. Performance Metrics Display
- **Total Workers**: Sum of all workers across months
- **Person Days**: Total work days generated
- **Money Spent**: Total expenditure (formatted in ₹Lakhs/₹Crores)
- **Works Completed**: Total number of works completed

### 4. Visual Charts
- **Workers Chart**: Bar chart showing monthly worker count
- **Person Days Chart**: Line chart showing work days trend
- **Expenditure Chart**: Bar chart showing monthly spending
- All charts are responsive and interactive

### 5. Data Caching
- MongoDB stores API responses for 24 hours
- Automatic cache refresh
- Fallback to cached data when API is down
- Mock data as final fallback

### 6. Low-Literacy Design
- Large icons (👥, 📅, 💰, 🏗️)
- Simple language ("Money Spent", "People Worked")
- Color-coded trends (green = improvement, red = decline)
- Large touch targets for mobile

### 7. Error Handling
- Loading states with spinner
- Error messages with fallback suggestions
- Graceful degradation when services unavailable

## 🔧 Technology Stack

### Frontend
- React 18.2.0
- Tailwind CSS 3.3.6
- Recharts 2.10.3
- Axios 1.6.2
- React Router DOM 6.20.1

### Backend
- Express 4.18.2
- Mongoose 8.0.3
- Axios 1.6.2
- CORS 2.8.5
- dotenv 16.3.1

### Development
- React Scripts 5.0.1
- Nodemon 3.0.2
- Concurrently 8.2.2

## 🚀 Quick Start Commands

```bash
# Install all dependencies
npm run install-all

# Run both frontend and backend
npm run dev

# Run only backend
npm run server

# Run only frontend
npm run client

# Build for production
npm run build
```

## 📊 Data Flow

1. User selects state → Frontend calls `/api/districts?state=X`
2. User selects district → Frontend calls `/api/fetch?state=X&district=Y`
3. Backend checks MongoDB cache for fresh data (< 24 hours)
4. If no cache or expired:
   - Try fetching from data.gov.in API
   - Save to MongoDB cache
   - Return data to frontend
5. If API fails:
   - Try to serve from cache (even if expired)
   - If no cache, return mock data
6. Frontend displays data in charts and cards

## 🎨 Design Philosophy

### Accessibility
- Semantic HTML
- Keyboard navigation support
- Screen reader friendly
- High contrast colors

### Mobile-First
- Responsive grid layouts
- Touch-friendly buttons
- Readable text sizes
- Optimized charts for small screens

### User Experience
- Fast loading with caching
- Clear error messages
- Loading indicators
- Smooth transitions

## 🔒 Security Considerations

- CORS configured for specific origins
- Environment variables for sensitive data
- No API keys in client code
- MongoDB connection secured
- Input validation on backend

## 📈 Future Enhancements

Possible improvements:
- Export data to PDF/Excel
- Compare multiple districts
- Historical data visualization
- Email alerts for performance changes
- Multi-language support
- Offline mode with service workers
- Push notifications
- Advanced filtering and search

## 🐛 Known Limitations

1. **Geolocation**: Requires HTTPS in production (works on localhost)
2. **API Dependency**: Relies on data.gov.in API structure (may need updates)
3. **District Data**: Pre-configured districts may not include all districts
4. **Reverse Geocoding**: Uses free API (rate limits may apply)

## 📝 Notes

- Mock data is generated randomly for demonstration
- Real API integration requires valid API key from data.gov.in
- MongoDB can be replaced with any other database
- Charts can be customized further with Recharts options
- All Indian states are included in the dropdown

## 🤝 Contributing

This is a prototype project. For production use:
1. Add proper error logging
2. Implement rate limiting
3. Add authentication if needed
4. Set up monitoring and analytics
5. Add comprehensive testing
6. Improve API integration based on actual data.gov.in structure

## 📄 License

MIT License - Free to use and modify.
