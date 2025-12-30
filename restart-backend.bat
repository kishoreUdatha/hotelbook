@echo off
echo ========================================
echo Restarting User Service Backend
echo ========================================
echo.

cd backend\services\user-service

echo Stopping any running Node processes...
taskkill /F /IM node.exe 2>nul

echo.
echo Starting User Service...
echo.

start cmd /k "npm start"

echo.
echo ========================================
echo User Service is starting...
echo Check the new terminal window for logs
echo ========================================
echo.
echo You should see:
echo   - Port 3001
echo   - CORS enabled for: http://localhost:3000,http://localhost:5000
echo.
pause
