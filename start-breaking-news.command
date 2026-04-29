#!/bin/bash

# Bilingual Daily News - One-Click Launcher

clear
echo "=========================================="
echo "  Bilingual Daily News"
echo "=========================================="
echo ""
echo "Starting application..."
echo ""

# Change to the directory containing this script
cd "$(dirname "$0")"

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "Node.js is not installed!"
    echo "Please install Node.js from https://nodejs.org/"
    read -p "Press Enter to exit..."
    exit 1
fi

# Install dependencies if needed
if [ ! -d "node_modules" ]; then
    echo "Installing dependencies..."
    npm install
    if [ $? -ne 0 ]; then
        echo "Failed to install dependencies!"
        read -p "Press Enter to exit..."
        exit 1
    fi
    echo ""
fi

PORT=3008

# Kill any existing process on the port
EXISTING=$(lsof -ti :$PORT 2>/dev/null)
if [ -n "$EXISTING" ]; then
    echo "Stopping existing server on port $PORT..."
    kill -9 $EXISTING 2>/dev/null
    sleep 1
fi

# Get local IP address
IP=$(ipconfig getifaddr en0 2>/dev/null || ipconfig getifaddr en1 2>/dev/null || echo "localhost")

echo "App will be available at:"
echo "  Local:   http://localhost:$PORT"
echo "  Network: http://$IP:$PORT"
echo ""
echo "Press Ctrl+C to stop the server"
echo "=========================================="
echo ""

# Open in default browser
open "http://localhost:$PORT"

# Start the dev server
npm run dev

# Keep terminal open if there's an error
if [ $? -ne 0 ]; then
    echo ""
    echo "Error occurred. Press any key to close..."
    read -n 1
fi
