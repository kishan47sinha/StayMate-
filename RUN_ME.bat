@echo off
echo ========================================
echo StayMate - Server Startup Script
echo ========================================
echo.

echo Step 1: Checking for .env file...
if not exist "backend\.env" (
    echo Creating .env file...
    echo PORT=5000> backend\.env
    echo MONGO_URI=mongodb://localhost:27017/staymate>> backend\.env
    echo NODE_ENV=development>> backend\.env
    echo ✅ .env file created!
) else (
    echo ✅ .env file already exists
)
echo.

echo Step 2: Installing backend dependencies...
cd backend
if not exist "node_modules" (
    call npm install
) else (
    echo ✅ Dependencies already installed
)
echo.

echo Step 3: Seeding database...
call npm run seed
echo.

echo Step 4: Starting backend server...
echo ⚠️  KEEP THIS WINDOW OPEN!
echo The backend server will run here.
echo.
call npm start

