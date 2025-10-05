@echo off
echo Starting Binary Converter Development Environment...
echo.

echo [1/2] Starting Backend Server...
start cmd /k "cd backend && npm start"

timeout /t 3 /nobreak > nul

echo [2/2] Starting Frontend Dev Server...
start cmd /k "cd frontend && npm run dev"

echo.
echo ========================================
echo   Binary Converter is starting!
echo ========================================
echo   Backend:  http://localhost:5000
echo   Frontend: http://localhost:3000
echo ========================================
echo.
pause
