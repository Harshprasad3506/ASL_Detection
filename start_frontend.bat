@echo off
echo =====================================
echo   ASL Detection - Starting Frontend
echo =====================================

cd /d "%~dp0\frontend"

echo Installing npm dependencies (if needed)...
call npm install

echo.
echo Starting Vite dev server on http://localhost:5173
echo.

call npm run dev

pause
