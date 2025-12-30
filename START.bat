@echo off
echo ========================================
echo Hotel and Restaurant Booking System
echo Starting All Services...
echo ========================================
echo.

echo Step 1/5: Starting Docker containers...
docker-compose up -d
if %errorlevel% neq 0 (
    echo ERROR: Failed to start Docker containers
    echo Please make sure Docker Desktop is running
    pause
    exit /b 1
)
echo ✅ Docker containers started
echo.

echo Step 2/5: Waiting for databases to be ready (30 seconds)...
timeout /t 30 /nobreak > nul
echo ✅ Databases should be ready
echo.

echo Step 3/5: Starting backend services...
echo Opening 4 terminal windows for backend services...

start "User Service (3001)" cmd /k "cd backend\services\user-service && npm run dev"
timeout /t 2 /nobreak > nul

start "Hotel Service (3002)" cmd /k "cd backend\services\hotel-service && npm run dev"
timeout /t 2 /nobreak > nul

start "Restaurant Service (3003)" cmd /k "cd backend\services\restaurant-service && npm run dev"
timeout /t 2 /nobreak > nul

start "Booking Service (3004)" cmd /k "cd backend\services\booking-service && npm run dev"
timeout /t 2 /nobreak > nul

echo ✅ Backend services are starting...
echo.

echo Step 4/5: Waiting for backend services to initialize (20 seconds)...
timeout /t 20 /nobreak > nul
echo.

echo Step 5/5: Starting frontend application...
start "Frontend (5000)" cmd /k "cd frontend && npm run dev"
echo ✅ Frontend is starting...
echo.

echo ========================================
echo ALL SERVICES STARTED!
echo ========================================
echo.
echo 🌐 Frontend Application: http://localhost:5000
echo 🔧 User Service API:     http://localhost:3001
echo 🏨 Hotel Service API:    http://localhost:3002
echo 🍽️  Restaurant API:       http://localhost:3003
echo 💳 Booking Service API:  http://localhost:3004
echo.
echo 🗄️  pgAdmin:              http://localhost:5050
echo 🗄️  Mongo Express:        http://localhost:8081
echo.
echo ⏳ Please wait 1-2 minutes for all services to fully start
echo 📝 Check each terminal window for service status
echo.
echo Press any key to run health check...
pause > nul

node scripts\health-check.js

echo.
echo Press any key to exit (services will continue running)...
pause > nul
