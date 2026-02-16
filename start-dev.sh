#!/bin/bash

# DevOps Tracker - Unified Startup Script (No Docker)

echo "🚀 Starting DevOps Tracker Environment..."

# 1. Database Reminder
echo "🐘 NOTE: Please ensure your local PostgreSQL is running on port 5432."
echo "   Database: devops_tracker"
echo "   User: user / Password: password"

# 2. Start Backend (Quarkus)
echo "☕ Starting Quarkus Backend in Dev Mode..."
cd devops-tracker-backend
# Running in background/parallel might be tricky in a single script without screen/tmux
# But for now, we'll suggest running it
./mvnw quarkus:dev &
BACKEND_PID=$!
cd ..

# 3. Start Frontend (React)
echo "⚛️ Starting React Frontend..."
cd devops-tracker-frontend
npm install --quiet
npm run dev &
FRONTEND_PID=$!
cd ..

echo "✅ Services starting up..."
echo "Backend: http://localhost:8080"
echo "Frontend: http://localhost:5173"
echo "Seed Data: http://localhost:8080/api/v1/seed"

# Wait for both processes
wait $BACKEND_PID $FRONTEND_PID
