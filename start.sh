#!/bin/bash

set -e

echo "🚀 Starting Store Management System..."
echo ""

if ! docker info > /dev/null 2>&1; then
    echo "❌ Docker is not running. Please start Docker and try again."
    exit 1
fi

if ! command -v docker-compose &> /dev/null && ! docker compose version &> /dev/null; then
    echo "❌ docker-compose is not installed. Please install it and try again."
    exit 1
fi

if docker compose version &> /dev/null; then
    COMPOSE_CMD="docker compose"
else
    COMPOSE_CMD="docker-compose"
fi

echo "📦 Building and starting containers..."
echo ""

$COMPOSE_CMD up -d --build

echo ""
echo "⏳ Waiting for services to be ready..."
echo ""

echo "Waiting for backend (this may take a moment)..."
timeout=60
counter=0
while ! curl -s http://localhost:3001/api/stores > /dev/null 2>&1; do
    if [ $counter -ge $timeout ]; then
        echo "❌ Backend failed to start within $timeout seconds"
        echo "Check logs with: $COMPOSE_CMD logs backend"
        exit 1
    fi
    sleep 2
    counter=$((counter + 2))
    echo -n "."
done
echo " ✅ Backend is ready!"

echo "Waiting for frontend..."
counter=0
while ! curl -s http://localhost:5173 > /dev/null 2>&1; do
    if [ $counter -ge $timeout ]; then
        echo "❌ Frontend failed to start within $timeout seconds"
        echo "Check logs with: $COMPOSE_CMD logs frontend"
        exit 1
    fi
    sleep 2
    counter=$((counter + 2))
    echo -n "."
done
echo " ✅ Frontend is ready!"

echo ""
echo "✨ All services are ready!"
echo ""
echo "📱 Access the application:"
echo "   Frontend: http://localhost:5173"
echo "   Backend API: http://localhost:3001/api"
echo ""
echo "📊 Useful commands:"
echo "   View logs:        $COMPOSE_CMD logs -f"
echo "   Stop services:    $COMPOSE_CMD down"
echo "   Restart:          $COMPOSE_CMD restart"
echo "   View status:      $COMPOSE_CMD ps"
echo ""
