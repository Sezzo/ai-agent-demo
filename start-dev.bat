@echo off
REM Airbus News Aggregator - Local Development Starter
REM Windows Batch Script

echo.
echo =====================================
echo  Airbus News Aggregator
echo  Local Development Startup
echo =====================================
echo.

REM Check if Node.js is installed
node --version >nul 2>&1
if errorlevel 1 (
    echo ERROR: Node.js is not installed or not in PATH
    echo Please install Node.js from https://nodejs.org/
    pause
    exit /b 1
)

echo Node.js version:
node --version

echo.
echo Starting Backend Server on Port 5000...
echo.

REM Start Backend in new window
start "Airbus News Aggregator - Backend" cmd /k "cd backend && npm install && npm start"

REM Wait for backend to start
timeout /t 4 /nobreak

echo.
echo Starting Frontend Server on Port 3000...
echo.

REM Start Frontend in new window
start "Airbus News Aggregator - Frontend" cmd /k "cd frontend && npm install && npm start"

echo.
echo =====================================
echo  ✓ Services Starting...
echo =====================================
echo.
echo Frontend:  http://localhost:3000
echo Backend:   http://localhost:5000
echo Health:    http://localhost:5000/health
echo.
echo API Endpoint: http://localhost:5000/api/news
echo.
echo Two command windows will open shortly.
echo Close them to stop the services.
echo =====================================
echo.

pause
