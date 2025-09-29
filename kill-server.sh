#!/bin/bash

# Kill Server Script for Path2Learning Platform
# This script ensures all Python HTTP servers are properly terminated

echo "🛑 Killing all Python HTTP servers..."

# Kill all python http server processes
pkill -f "python.*http.server" 2>/dev/null
pkill -f "python3.*http.server" 2>/dev/null

# Wait a moment for processes to terminate
sleep 2

# Check if any servers are still running
RUNNING=$(ps aux | grep "python.*http.server" | grep -v grep | wc -l)

if [ $RUNNING -eq 0 ]; then
    echo "✅ All servers stopped successfully"
else
    echo "⚠️  Some servers may still be running. Forcing termination..."
    pkill -9 -f "python.*http.server" 2>/dev/null
    sleep 1
    echo "🔥 Force kill completed"
fi

# Show any ports that might still be in use
echo "🔍 Checking common development ports..."
for port in 8000 8080 3000 5000; do
    if lsof -i :$port >/dev/null 2>&1; then
        echo "⚠️  Port $port is still in use:"
        lsof -i :$port
    fi
done

echo "🏁 Kill script completed"