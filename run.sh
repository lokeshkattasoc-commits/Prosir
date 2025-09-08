#!/bin/bash

echo "========================================"
echo "   PROJEXX - Government Exam Processor"
echo "========================================"
echo

echo "Starting PROJEXX application..."
echo

# Check if Python is installed
if ! command -v python3 &> /dev/null; then
    echo "Python 3 is not installed or not in PATH."
    echo "Please install Python 3.8 or higher."
    echo
    echo "Opening website in browser..."
    if command -v xdg-open &> /dev/null; then
        xdg-open index.html
    elif command -v open &> /dev/null; then
        open index.html
    else
        echo "Please open index.html in your browser manually."
    fi
    exit 1
fi

echo "Python found. Installing dependencies..."
pip3 install -r requirements.txt

echo
echo "Starting Flask backend..."
python3 app.py &
BACKEND_PID=$!

echo
echo "Waiting for backend to start..."
sleep 3

echo
echo "Starting web server..."
python3 -m http.server 8000 &
FRONTEND_PID=$!

echo
echo "PROJEXX is now running!"
echo "Frontend: http://localhost:8000"
echo "Backend:  http://localhost:5000"
echo
echo "Press Ctrl+C to stop the servers."

# Function to cleanup on exit
cleanup() {
    echo
    echo "Stopping servers..."
    kill $BACKEND_PID 2>/dev/null
    kill $FRONTEND_PID 2>/dev/null
    exit 0
}

# Set trap to cleanup on script exit
trap cleanup SIGINT SIGTERM

# Wait for user to stop
wait
