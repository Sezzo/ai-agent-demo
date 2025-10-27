#!/bin/bash

# Airbus News Aggregator - Local Development Startup Script
# macOS / Linux

clear

echo "====================================="
echo "  Airbus News Aggregator"
echo "  Local Development Startup"
echo "====================================="
echo ""

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "ERROR: Node.js is not installed"
    echo "Please install from https://nodejs.org/"
    exit 1
fi

echo "Node.js version:"
node --version
echo ""

# Function to cleanup on exit
cleanup() {
    echo ""
    echo "Stopping services..."
    kill $BACKEND_PID 2>/dev/null
    kill $FRONTEND_PID 2>/dev/null
    wait $BACKEND_PID 2>/dev/null
    wait $FRONTEND_PID 2>/dev/null
    echo "Services stopped"
    exit 0
}

# Set trap to catch CTRL+C
trap cleanup SIGINT SIGTERM

echo "Starting Backend Server on Port 5000..."
echo ""

# Start Backend
(
    cd backend
    echo "Installing dependencies..."
    npm install > /dev/null 2>&1
    echo "Backend dependencies installed"
    npm start
) &
BACKEND_PID=$!

# Wait for backend to start
sleep 4

echo ""
echo "Starting Frontend Server on Port 3000..."
echo ""

# Start Frontend
(
    cd frontend
    echo "Installing dependencies..."
    npm install > /dev/null 2>&1
    echo "Frontend dependencies installed"
    npm start
) &
FRONTEND_PID=$!

# Wait for frontend to start
sleep 4

clear

echo "====================================="
echo "  ✓ Services Running"
echo "====================================="
echo ""
echo "Frontend:  http://localhost:3000"
echo "Backend:   http://localhost:5000"
echo "Health:    http://localhost:5000/health"
echo ""
echo "API Endpoint: http://localhost:5000/api/news"
echo ""
echo "Backend PID:  $BACKEND_PID"
echo "Frontend PID: $FRONTEND_PID"
echo ""
echo "Press CTRL+C to stop all services"
echo "====================================="
echo ""

# Wait for both processes
wait $BACKEND_PID
wait $FRONTEND_PID
