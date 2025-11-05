# Setup Instructions for StayMate

## Complete Setup Guide

Follow these instructions carefully to set up your StayMate application.

### Prerequisites ✅

1. **Node.js** - Version 14 or higher
   - Download from: https://nodejs.org/
   - Verify installation: `node --version`

2. **MongoDB** - Choose one option:
   - **Local MongoDB**: Download from https://www.mongodb.com/try/download/community
   - **MongoDB Atlas** (Cloud): Free tier at https://www.mongodb.com/cloud/atlas

### Step 1: Clone or Download Project 📦

Make sure you have the complete project structure with `backend/` and `frontend/` folders.

### Step 2: Setup Backend 🔧

1. Navigate to backend folder:
   ```bash
   cd backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create `.env` file:
   
   Create a new file named `.env` in the `backend` folder with the following content:

   **For Local MongoDB:**
   ```env
   PORT=5000
   MONGO_URI=mongodb://localhost:27017/staymate
   NODE_ENV=development
   ```

   **For MongoDB Atlas:**
   ```env
   PORT=5000
   MONGO_URI=your_atlas_connection_string_here
   NODE_ENV=development
   ```

   > **Note**: Replace `your_atlas_connection_string_here` with your actual MongoDB Atlas connection string.

4. Seed the database:
   ```bash
   npm run seed
   ```
   
   You should see:
   ```
   Connected to MongoDB
   Cleared existing data
   Inserted 6 PG listings
   Inserted 5 roommate posts
   ```

5. Start the backend server:
   ```bash
   npm start
   ```
   
   You should see:
   ```
   MongoDB connected successfully
   Server is running on port 5000
   ```

### Step 3: Setup Frontend ⚛️

1. Open a **NEW** terminal window
2. Navigate to frontend folder:
   ```bash
   cd frontend
   ```

3. Install dependencies:
   ```bash
   npm install
   ```

4. Start the frontend server:
   ```bash
   npm run dev
   ```

   You should see something like:
   ```
   VITE v5.x.x  ready in xxx ms
   ➜  Local:   http://localhost:3000/
   ```

### Step 4: Access the Application 🌐

Open your browser and visit:
```
http://localhost:3000
```

### Step 5: Verify Everything Works ✅

1. **Home Page**: Should show hero section and stats
2. **PG Listings**: Click "Browse PGs" - should show 6 PG listings
3. **Find Roommate**: Click "Find Roommates" - should show 5 roommate posts
4. **Rating**: Click on a PG, try rating it
5. **Favorites**: Add items to favorites, check Favorites page
6. **Chat**: Click "Chat" button to open chat modal
7. **Filters**: Try filtering by city, rent, amenities

### Troubleshooting 🔍

#### Backend Issues

**Problem**: `MongoDB connection error`

**Solutions**:
- For local MongoDB: Make sure MongoDB service is running
  - Windows: Check Services, start MongoDB service
  - Mac/Linux: `sudo systemctl start mongod` or `brew services start mongodb-community`
- For Atlas: Check connection string, network access, and database user permissions

**Problem**: `Cannot find module`

**Solution**:
```bash
cd backend
rm -rf node_modules package-lock.json
npm install
```

**Problem**: Port 5000 already in use

**Solution**: Change PORT in `.env` to another port (e.g., 5001), then update frontend `vite.config.js` proxy target

#### Frontend Issues

**Problem**: Blank screen or API errors

**Solutions**:
- Make sure backend is running on port 5000
- Check browser console for errors
- Verify proxy in `vite.config.js`:
  ```javascript
  proxy: {
    '/api': {
      target: 'http://localhost:5000',
      changeOrigin: true
    }
  }
  ```

**Problem**: Styles not loading

**Solution**:
```bash
cd frontend
rm -rf node_modules package-lock.json
npm install
npm run dev
```

#### Database Issues

**Problem**: No data showing

**Solution**:
```bash
cd backend
npm run seed
```

**Problem**: Seeding fails

**Solutions**:
- Check MongoDB connection
- Ensure MongoDB service is running
- Check `.env` file is correct
- For Atlas: verify connection string and network access

### Development Tips 💡

1. **Backend auto-reload**: Use `npm run dev` instead of `npm start`
2. **Clear database**: Delete database and run `npm run seed` again
3. **Hot reload**: Frontend automatically reloads on save
4. **Console logs**: Check both terminal windows for errors
5. **Browser DevTools**: F12 for debugging frontend issues

### Project Structure 📁

```
staymate/
├── backend/
│   ├── models/          # MongoDB schemas
│   ├── routes/          # API routes
│   ├── server.js        # Main server file
│   ├── seed.js          # Database seeding
│   ├── .env             # Environment variables (CREATE THIS)
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── components/  # React components
│   │   ├── pages/       # Page components
│   │   ├── services/    # API calls
│   │   └── utils/       # Utilities
│   └── package.json
│
└── README.md
```

### Next Steps 🚀

1. Explore all features
2. Customize dummy data in `backend/seed.js`
3. Modify styling in `frontend/src/index.css` and Tailwind
4. Add more PGs and roommates
5. Customize for your college/city

### Commands Reference 📝

```bash
# Backend
cd backend
npm install        # Install dependencies
npm start          # Start server
npm run dev        # Start with auto-reload
npm run seed       # Seed database

# Frontend
cd frontend
npm install        # Install dependencies
npm run dev        # Start dev server
npm run build      # Build for production
npm run preview    # Preview production build
```

### Support 💬

If you encounter issues:

1. Check this troubleshooting guide
2. Verify all prerequisites are installed
3. Check both terminal windows for error messages
4. Review the main README.md
5. Search error messages online

---

**Happy Hacking! 🎉**
