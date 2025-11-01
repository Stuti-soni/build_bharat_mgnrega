# Deployment Guide

## 🌐 Deploy to Production

### Option 1: Vercel (Frontend) + Render (Backend)

#### Deploy Backend to Render

1. **Create Account**
   - Sign up at [render.com](https://render.com)

2. **Create New Web Service**
   - Click "New +" → "Web Service"
   - Connect your GitHub repository
   - Select the repository

3. **Configure Service**
   - **Name**: `mgnrega-backend`
   - **Root Directory**: `server`
   - **Environment**: `Node`
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
   - **Plan**: Free (or paid)

4. **Environment Variables**
   Add these in Render dashboard:
   ```
   PORT=5000
   MONGODB_URI=your_mongodb_atlas_connection_string
   API_KEY=your_data_gov_in_api_key
   API_BASE_URL=https://api.data.gov.in
   NODE_ENV=production
   ```

5. **Deploy**
   - Click "Create Web Service"
   - Note the service URL (e.g., `https://mgnrega-backend.onrender.com`)

#### Deploy Frontend to Vercel

1. **Create Account**
   - Sign up at [vercel.com](https://vercel.com)

2. **Import Project**
   - Click "Add New" → "Project"
   - Import from GitHub
   - Select your repository

3. **Configure Project**
   - **Root Directory**: `client`
   - **Framework Preset**: Create React App
   - **Build Command**: `npm run build`
   - **Output Directory**: `build`

4. **Environment Variables**
   ```
   REACT_APP_API_URL=https://mgnrega-backend.onrender.com
   ```

5. **Deploy**
   - Click "Deploy"
   - Note your frontend URL (e.g., `https://mgnrega-app.vercel.app`)

6. **Update CORS**
   - Update `server/server.js` to allow your Vercel domain:
   ```javascript
   app.use(cors({
     origin: ['https://your-app.vercel.app', 'http://localhost:3000'],
     credentials: true
   }));
   ```
   - Redeploy backend

### Option 2: Railway (Full Stack)

1. **Sign up** at [railway.app](https://railway.app)

2. **Deploy Backend**
   - New Project → Deploy from GitHub
   - Select repository
   - Root Directory: `server`
   - Add environment variables
   - Deploy

3. **Deploy Frontend**
   - Add another service
   - Root Directory: `client`
   - Build Command: `npm install && npm run build`
   - Start Command: `npx serve -s build`
   - Add environment variable: `REACT_APP_API_URL=your_backend_url`

### Option 3: Heroku (Both Services)

#### Backend

```bash
# Install Heroku CLI
heroku login

# Create app
cd server
heroku create mgnrega-backend

# Set environment variables
heroku config:set MONGODB_URI=your_mongodb_uri
heroku config:set API_KEY=your_api_key
heroku config:set NODE_ENV=production

# Deploy
git push heroku main
```

#### Frontend

```bash
# Create app
cd client
heroku create mgnrega-frontend --buildpack https://github.com/mars/create-react-app-buildpack.git

# Set environment
heroku config:set REACT_APP_API_URL=https://mgnrega-backend.herokuapp.com

# Deploy
git push heroku main
```

## 🗄️ MongoDB Setup

### MongoDB Atlas (Recommended for Production)

1. **Create Account** at [mongodb.com/cloud/atlas](https://www.mongodb.com/cloud/atlas)

2. **Create Cluster**
   - Choose free tier (M0)
   - Select region closest to your backend
   - Create cluster

3. **Database Access**
   - Create database user
   - Save username and password

4. **Network Access**
   - Add IP address: `0.0.0.0/0` (allow all, or specific IPs)

5. **Get Connection String**
   - Click "Connect" → "Connect your application"
   - Copy connection string
   - Replace `<password>` with your database password
   - Use in `MONGODB_URI` environment variable

## 🔒 Security Best Practices

1. **Never commit `.env` files**
2. **Use environment variables** in hosting platforms
3. **Enable HTTPS** (automatic on Vercel/Render)
4. **Restrict CORS** to your frontend domain only
5. **Use strong MongoDB passwords**
6. **Rotate API keys** regularly

## ✅ Post-Deployment Checklist

- [ ] Backend is accessible at `/api/health`
- [ ] Frontend can connect to backend API
- [ ] MongoDB connection is working
- [ ] Environment variables are set correctly
- [ ] CORS is configured for frontend domain
- [ ] HTTPS is enabled
- [ ] Error handling is working
- [ ] Mobile view is responsive

## 🐛 Common Deployment Issues

### CORS Errors
- Update CORS origin in `server/server.js`
- Include both production and development URLs

### MongoDB Connection Failed
- Check connection string format
- Verify network access settings
- Check if IP is whitelisted

### Build Fails
- Check Node.js version (v14+)
- Verify all dependencies in `package.json`
- Check build logs for specific errors

### Environment Variables Not Working
- Verify variable names match code
- Restart service after adding variables
- Check if variables are loaded (use console.log)

## 📊 Monitoring

Consider adding:
- Error tracking (Sentry)
- Analytics (Google Analytics)
- Uptime monitoring (UptimeRobot)
- Log aggregation (Papertrail)

## 🔄 Continuous Deployment

Both Vercel and Render support automatic deployments:
- Push to `main` branch → Auto deploy
- Create pull request → Preview deployment (Vercel)

No manual steps needed after initial setup!
