# Required Software Installation Guide

## 📦 Essential Applications

To run the **Our Voice, Our Rights** MGNREGA Dashboard, you need the following software on your laptop:

---

## 1. Node.js & npm (REQUIRED) ⚡

**What it is**: JavaScript runtime and package manager

**Download**: https://nodejs.org/
- **Recommended**: Download the **LTS (Long Term Support)** version
- This includes both Node.js and npm automatically

**Verify Installation**:
```bash
node --version    # Should show v16.x or higher
npm --version     # Should show 8.x or higher
```

**Windows**: Download the `.msi` installer and run it
**Mac**: Download the `.pkg` installer
**Linux**: Use package manager: `sudo apt install nodejs npm` (Ubuntu/Debian)

---

## 2. MongoDB (Choose ONE Option)

### Option A: MongoDB Community Server (Local) 🗄️

**What it is**: Local database server

**Download**: https://www.mongodb.com/try/download/community
- Select your OS (Windows/Mac/Linux)
- Download and install
- During installation, check "Install MongoDB as a Service" (Windows)

**Start MongoDB** (Windows):
- Usually starts automatically as a service
- Or use: `net start MongoDB`

**Start MongoDB** (Mac/Linux):
```bash
mongod
```

**Verify**: MongoDB should run on `mongodb://localhost:27017`

### Option B: MongoDB Atlas (Cloud - RECOMMENDED) ☁️

**What it is**: Free cloud database (no local installation needed!)

**Steps**:
1. Go to https://www.mongodb.com/cloud/atlas
2. Sign up for free account
3. Create a free cluster (M0 Sandbox)
4. Get connection string
5. Use connection string in `server/.env`

**Advantage**: No local installation, works everywhere, free tier available

---

## 3. Code Editor (Optional but Recommended) 📝

### Visual Studio Code (Recommended)

**Download**: https://code.visualstudio.com/
- Free, popular, has great extensions
- Includes integrated terminal
- Excellent React/Node.js support

### Alternative Editors:
- **WebStorm** (paid, powerful)
- **Sublime Text** (lightweight)
- **Atom** (free, open-source)

---

## 4. Git (Optional) 🔄

**What it is**: Version control system

**Download**: https://git-scm.com/downloads

**Why you might need it**:
- To clone/download projects from GitHub
- For deployment to Vercel/Render
- For version control if you modify the code

**Verify Installation**:
```bash
git --version
```

---

## 📋 Quick Checklist

Before starting the project, make sure you have:

- [ ] ✅ **Node.js** installed (v14 or higher)
  - Check: `node --version`
  
- [ ] ✅ **npm** installed (comes with Node.js)
  - Check: `npm --version`
  
- [ ] ✅ **MongoDB** (local OR Atlas cloud account)
  - Local: MongoDB service running
  - Cloud: MongoDB Atlas connection string ready

- [ ] ⭐ **Code Editor** (optional but helpful)
  - VS Code recommended

- [ ] ⭐ **Git** (optional)
  - Needed for deployment

---

## 🚀 After Installation

1. **Open Terminal/Command Prompt** (or VS Code terminal)

2. **Navigate to project folder**:
   ```bash
   cd C:\Users\stuti\Downloads\bharat_build
   ```

3. **Install dependencies**:
   ```bash
   npm run install-all
   ```

4. **Set up environment** (see README.md for details)

5. **Start the app**:
   ```bash
   npm run dev
   ```

---

## 🆘 Troubleshooting

### Node.js Not Found
- Make sure Node.js is installed and added to PATH
- Restart terminal after installation
- Try `npm install -g npm@latest` to update npm

### MongoDB Connection Failed
- **Local**: Check if MongoDB service is running
  - Windows: Services → MongoDB → Start
  - Mac/Linux: Run `mongod` in terminal
- **Cloud**: Verify connection string in `.env` file

### Port Already in Use
- Close other applications using port 3000 or 5000
- Or change ports in configuration files

---

## 💡 Tips

1. **For Beginners**: 
   - Use MongoDB Atlas (cloud) - easier setup
   - Use VS Code as editor
   - Follow QUICKSTART.md guide

2. **Minimum Requirements**:
   - Windows 10/11, macOS 10.14+, or Linux
   - 4GB RAM (8GB recommended)
   - 500MB free disk space
   - Internet connection (for npm packages)

3. **No Installation Needed** (Alternative):
   - Use online IDEs like CodeSandbox or StackBlitz
   - But MongoDB Atlas still needed for database

---

## 📞 Need Help?

- Check `README.md` for detailed setup
- Check `QUICKSTART.md` for quick setup
- Verify all versions match requirements
- Ensure all services are running

**You're ready when you can run:**
```bash
node --version   ✅
npm --version    ✅
mongod --version ✅ (if using local MongoDB)
```
