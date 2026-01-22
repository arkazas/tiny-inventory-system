#!/bin/sh

echo "Installing frontend dependencies..."
npm install

echo "Starting frontend dev server..."
exec npm run dev -- --host 0.0.0.0
