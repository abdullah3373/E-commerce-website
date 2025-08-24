#!/bin/bash

echo "Starting E-commerce MERN Application..."
echo "========================================"

# Check if MongoDB is running
if ! pgrep -x "mongod" > /dev/null
then
    echo "MongoDB is not running. Please start MongoDB first."
    echo "On macOS: brew services start mongodb-community"
    echo "On Ubuntu: sudo systemctl start mongod"
    echo "On Windows: Start MongoDB from Services"
    exit 1
fi

echo "MongoDB is running ✓"

# Install backend dependencies
echo "Installing backend dependencies..."
cd backend
npm install
if [ $? -ne 0 ]; then
    echo "Backend installation failed!"
    exit 1
fi

# Install frontend dependencies
echo "Installing frontend dependencies..."
cd ../frontend
npm install
if [ $? -ne 0 ]; then
    echo "Frontend installation failed!"
    exit 1
fi

echo "All dependencies installed successfully ✓"

# Start backend server in background
echo "Starting backend server..."
cd ../backend
npm start &
BACKEND_PID=$!

# Wait a bit for backend to start
sleep 3

# Start frontend server
echo "Starting frontend server..."
cd ../frontend
npm start &
FRONTEND_PID=$!

echo "========================================"
echo "Application started successfully!"
echo "Backend: http://localhost:5000"
echo "Frontend: http://localhost:3000"
echo "========================================"
echo "Press Ctrl+C to stop both servers"

# Wait for user interrupt
wait $BACKEND_PID $FRONTEND_PID
