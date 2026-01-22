#!/bin/sh

# Install deps in /app (bind-mounted to host); IDE can use ./backend/node_modules
echo "Installing backend dependencies..."
npm install

# Ensure data directory exists (required for SQLite when using dir volume)
mkdir -p /app/data

if [ ! -f "/app/data/database.sqlite3" ]; then
  echo "Database not found. Seeding database..."
  npm run seed
else
  echo "Database already exists. Skipping seed."
fi

echo "Starting backend server..."
npm start
