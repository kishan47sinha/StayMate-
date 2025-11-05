# 🚀 Quick Start Guide

Follow these steps to get StayMate up and running!

## Prerequisites

- Node.js (v14 or higher) - [Download](https://nodejs.org/)
- MongoDB - [Download](https://www.mongodb.com/try/download/community) or use [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)

## Step-by-Step Setup

### 1. Setup Backend

```bash
# Navigate to backend directory
cd backend

# Install dependencies
npm install

# Create .env file
# Copy the contents below to backend/.env:
```

**Create `backend/.env` file with:**
```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/staymate
NODE_ENV=development
```

**For MongoDB Atlas, use:**
```env
PORT=5000
MONGO_URI=your_mongodb_atlas_connection_string
NODE_ENV=development
```

```bash
# Seed the database with dummy data
npm run seed

# Start the backend server
npm start
```

Backend will run on `http://localhost:5000`

### 2. Setup Frontend

Open a **new terminal window**:

```bash
# Navigate to frontend directory
cd frontend

# Install dependencies
npm install

# Start the development server
npm run dev
```

Frontend will run on `http://localhost:3000`

## That's It! 🎉

1. Open your browser and visit `http://localhost:3000`
2. Explore the Home page
3. Browse PG listings
4. Find roommates
5. Add favorites
6. Rate PGs

## Troubleshooting

### Backend Issues

**MongoDB Connection Error**
- Make sure MongoDB is running
- Check your `.env` file has correct `MONGO_URI`
- For local MongoDB: `mongodb://localhost:27017/staymate`

**Port Already in Use**
- Change `PORT=5000` to another port in `.env`
- Update `vite.config.js` proxy target in frontend

### Frontend Issues

**Blank Screen**
- Make sure backend is running
- Check browser console for errors
- Verify proxy settings in `vite.config.js`

**Cannot Find Module**
- Run `npm install` again in both frontend and backend
- Delete `node_modules` and reinstall

### Database Issues

**No Data Showing**
- Run `npm run seed` in backend directory
- Check MongoDB connection
- Verify database name in `.env`

## Commands Reference

### Backend
```bash
npm install          # Install dependencies
npm start            # Start server
npm run dev          # Start with auto-reload
npm run seed         # Seed database
```

### Frontend
```bash
npm install          # Install dependencies
npm run dev          # Start dev server
npm run build        # Build for production
npm run preview      # Preview production build
```

## Next Steps

- Explore all features
- Modify dummy data in `backend/seed.js`
- Customize colors and styling
- Add your own PG listings

Happy coding! 🚀
