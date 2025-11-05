# 🚀 How to Start StayMate Server

Follow these steps to get your StayMate application running!

## 📋 Prerequisites

Before starting, make sure you have:
- ✅ Node.js installed
- ✅ MongoDB installed and running (or MongoDB Atlas account)
- ✅ All dependencies installed

---

## 🛠️ Step-by-Step Instructions

### **Step 1: Create Backend Environment File**

First, create a `.env` file in the `backend` folder:

```bash
# Navigate to backend folder
cd backend

# Create .env file (Windows PowerShell)
New-Item .env

# Or create manually with a text editor
```

**Add this content to `backend/.env`:**

**For Local MongoDB:**
```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/staymate
NODE_ENV=development
```

**For MongoDB Atlas (Cloud):**
```env
PORT=5000
MONGO_URI=your_mongodb_atlas_connection_string
NODE_ENV=development
```

---

### **Step 2: Install Backend Dependencies**

Open PowerShell or Terminal in the project root:

```bash
cd backend
npm install
```

Wait for installation to complete.

---

### **Step 3: Seed the Database**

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

---

### **Step 4: Start Backend Server**

```bash
npm start
```

You should see:
```
MongoDB connected successfully
Server is running on port 5000
```

**Keep this terminal open!** The backend is now running.

---

### **Step 5: Open New Terminal for Frontend**

Open a **NEW terminal/PowerShell window**:

```bash
cd frontend
npm install
npm run dev
```

You should see:
```
VITE v5.x.x  ready in xxx ms
➜  Local:   http://localhost:3000/
```

---

### **Step 6: Open in Browser**

Visit: **http://localhost:3000**

---

## ⚡ Quick Commands Summary

```bash
# Terminal 1 - Backend
cd backend
npm install          # First time only
npm run seed         # First time only
npm start            # Starts on port 5000

# Terminal 2 - Frontend (new terminal!)
cd frontend
npm install          # First time only
npm run dev          # Starts on port 3000
```

---

## 🔍 Troubleshooting

### Problem: "Cannot find module"

**Solution:**
```bash
cd backend
rm -rf node_modules package-lock.json
npm install
```

### Problem: MongoDB connection error

**For Local MongoDB:**
- Make sure MongoDB service is running
- Windows: Check Services and start MongoDB
- Mac/Linux: `sudo systemctl start mongod`

**For MongoDB Atlas:**
- Check your connection string
- Verify network access settings
- Check database user permissions

### Problem: Port already in use

**Solution:**
- Change PORT in `.env` to another number (e.g., 5001)
- Update `frontend/vite.config.js` proxy target

### Problem: Blank screen

**Solution:**
- Make sure backend is running on port 5000
- Check browser console for errors
- Try refreshing the page

---

## ✅ Verification Checklist

After starting both servers:

- [ ] Backend shows "Server is running on port 5000"
- [ ] Frontend shows "Local: http://localhost:3000"
- [ ] Browser opens without errors
- [ ] Home page displays properly
- [ ] Can navigate between pages
- [ ] PG listings show 6 entries
- [ ] Roommate posts show 5 entries

---

## 🎉 You're All Set!

Your StayMate application is now running! Explore the features:
- Browse PG listings
- Find roommates
- Rate PGs
- Add favorites
- Use filters
- Chat with owners

**Happy house hunting! 🏠**

