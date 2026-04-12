@echo off
SETLOCAL EnableDelayedExpansion

echo ==========================================
echo    DemoSpringAI - One-Click Launcher
echo ==========================================

:: Step 1: Start Backend
echo [*] Starting Spring Boot Backend...
start "DemoSpringAI - Backend" cmd /k "cd backend && echo Checking dependencies... && mvn spring-boot:run"

:: Step 2: Start Frontend
echo [*] Starting Vite Frontend...
echo [!] This may take a minute if npm install is needed.
start "DemoSpringAI - Frontend" cmd /k "cd frontend && if not exist node_modules (echo Installing dependencies... && npm install) && npm run dev"

echo.
echo ==========================================
echo SUCCESS: Launch commands sent!
echo 1. Wait for Backend (port 8080) to start.
echo 2. Wait for Frontend (port 5173) to start.
echo 3. Open http://localhost:5173 in your browser.
echo ==========================================
pause
