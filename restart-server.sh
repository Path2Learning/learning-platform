#!/bin/bash

# Restart Server Script for Path2Learning Platform
# This script kills the old server and starts a fresh one

PORT=${1:-8080}  # Default to port 8080, but allow override

echo "🔄 Restarting Path2Learning Development Server..."

# Kill existing servers
echo "🛑 Stopping existing servers..."
./kill-server.sh

# Wait a moment
sleep 1

# Start fresh server
echo "🚀 Starting fresh server..."
./start-server.sh $PORT