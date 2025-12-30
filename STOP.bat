@echo off
echo ========================================
echo Stopping All Services...
echo ========================================
echo.

echo Stopping Docker containers...
docker-compose down
echo ✅ Docker containers stopped
echo.

echo Killing Node.js processes...
taskkill /F /IM node.exe 2>nul
if %errorlevel% equ 0 (
    echo ✅ All Node.js processes terminated
) else (
    echo ℹ️  No Node.js processes were running
)
echo.

echo ========================================
echo ALL SERVICES STOPPED
echo ========================================
echo.
pause
