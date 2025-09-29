#!/bin/bash

# Start Server Script for Path2Learning Platform
# This script starts a fresh HTTP server for development

PORT=${1:-8080}  # Default to port 8080, but allow override
PLATFORM_DIR="/home/jsorell/my-gitrepos/organizations/Path2Learning/learning-platform"

echo "🚀 Starting Path2Learning Development Server..."
echo "📂 Directory: $PLATFORM_DIR"
echo "🌐 Port: $PORT"

# First, kill any existing servers
echo "🧹 Cleaning up existing servers..."
./kill-server.sh

# Change to the platform directory
cd "$PLATFORM_DIR" || {
    echo "❌ Error: Could not change to platform directory"
    exit 1
}

# Start the server in background (detached)
echo "🔥 Starting HTTP server on port $PORT in background..."
echo "🌐 Server will be available at: http://localhost:$PORT"
echo "🛑 Use './kill-server.sh' to stop the server"
echo "=================================================="

# Start server detached with output to log file
nohup python3 -m http.server $PORT > server.log 2>&1 &
SERVER_PID=$!

# Wait a moment to check if server started successfully
sleep 1

if kill -0 $SERVER_PID 2>/dev/null; then
    echo "✅ Server started successfully! PID: $SERVER_PID"
    echo "📋 Log file: server.log"
    echo "🔍 Check server status: lsof -i :$PORT"
    echo "🔍 View logs: tail -f server.log"
else
    echo "❌ Server failed to start"
    exit 1
fi