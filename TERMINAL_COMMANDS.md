# 🖥️ Terminal Commands to Start StayMate Server

Copy and paste these commands **exactly as shown** into your PowerShell or Terminal.

---

## 📝 ALL TERMINAL COMMANDS IN ORDER

### **TERMINAL 1 - Backend Server**

Open your first terminal/PowerShell window and run:

```powershell
# Navigate to backend folder
cd backend

# Install dependencies (first time only)
npm install

# Seed database with dummy data (first time only)
npm run seed

# Start the backend server
npm start
```

**Expected Output:**
```
MongoDB connected successfully
Server is running on port 5000
```

**⚠️ KEEP THIS TERMINAL OPEN!** Your backend server is running here.

---

### **TERMINAL 2 - Frontend Server**

Open a **NEW** terminal/PowerShell window and run:

```powershell
# Navigate to frontend folder
cd frontend

# Install dependencies (first time only)
npm install

# Start the frontend development server
npm run dev
```

**Expected Output:**
```
VITE v5.x.x  ready in XXX ms

➜  Local:   http://localhost:3000/
```

---

### **BROWSER - View Your App**

Open your web browser and go to:

```
http://localhost:3000
```

---

## 🎯 COMPLETE COPY-PASTE COMMANDS

### **Option 1: PowerShell (Windows)**

#### Terminal 1 - Backend:
```powershell
cd backend
npm install
npm run seed
npm start
```

#### Terminal 2 - Frontend:
```powershell
cd frontend
npm install
npm run dev
```

---

### **Option 2: Command Prompt (Windows)**

#### Terminal 1 - Backend:
```cmd
cd backend
npm install
npm run seed
npm start
```

#### Terminal 2 - Frontend:
```cmd
cd frontend
npm install
npm run dev
```

---

### **Option 3: Terminal (Mac/Linux)**

#### Terminal 1 - Backend:
```bash
cd backend
npm install
npm run seed
npm start
```

#### Terminal 2 - Frontend:
```bash
cd frontend
npm install
npm run dev
```

---

## ⚡ QUICK START (If Already Installed)

If you've already run `npm install` before:

#### Terminal 1 - Backend:
```powershell
cd backend
npm start
```

#### Terminal 2 - Frontend:
```powershell
cd frontend
npm run dev
```

---

## 🔄 SUBSEQUENT RUNS (After First Time)

Once everything is installed:

#### Terminal 1 - Backend:
```powershell
cd backend
npm start
```

#### Terminal 2 - Frontend:
```powershell
cd frontend
npm run dev
```

---

## ❌ HOW TO STOP SERVERS

To stop the servers:

- **Terminal 1 (Backend)**: Press `Ctrl + C`
- **Terminal 2 (Frontend)**: Press `Ctrl + C`

---

## 🔍 TROUBLESHOOTING COMMANDS

### If dependencies fail:

```powershell
# Backend
cd backend
rm -r node_modules
npm install

# Frontend
cd frontend
rm -r node_modules
npm install
```

### If MongoDB connection fails:

```powershell
# Check if MongoDB is running (Windows)
Get-Service MongoDB

# Start MongoDB (Windows)
Start-Service MongoDB

# Check MongoDB (Mac/Linux)
sudo systemctl status mongod

# Start MongoDB (Mac/Linux)
sudo systemctl start mongod
```

### Clear everything and reinstall:

```powershell
# Backend
cd backend
Remove-Item -Recurse -Force node_modules, package-lock.json
npm install
npm run seed

# Frontend
cd frontend
Remove-Item -Recurse -Force node_modules, package-lock.json
npm install
```

---

## 📋 COMMAND CHEAT SHEET

| What to Do | Command |
|------------|---------|
| Start Backend | `cd backend` → `npm start` |
| Start Frontend | `cd frontend` → `npm run dev` |
| Install Backend | `cd backend` → `npm install` |
| Install Frontend | `cd frontend` → `npm install` |
| Seed Database | `cd backend` → `npm run seed` |
| Stop Server | Press `Ctrl + C` |

---

## ✅ VERIFICATION STEPS

After running all commands, verify:

1. ✅ Terminal 1 shows: "Server is running on port 5000"
2. ✅ Terminal 2 shows: "Local: http://localhost:3000"
3. ✅ Browser opens http://localhost:3000 without errors
4. ✅ You can see the Home page with hero section
5. ✅ You can navigate to PG Listings and see 6 PGs
6. ✅ You can navigate to Find Roommate and see 5 posts

---

## 🎉 YOU'RE DONE!

Your StayMate app is now running in the browser!

If you see any errors, check the terminal output for clues.

---

**That's it! Follow these commands and your app will be live! 🚀**



