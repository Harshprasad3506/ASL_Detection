@echo off
echo =====================================
echo   ASL Detection - Starting Backend
echo =====================================

cd /d "%~dp0"

REM Check if virtual environment exists
if exist ".venv\Scripts\activate.bat" (
    echo Activating .venv virtual environment...
    call .venv\Scripts\activate.bat
) else if exist "venv\Scripts\activate.bat" (
    echo Activating venv virtual environment...
    call venv\Scripts\activate.bat
) else (
    echo WARNING: No virtual environment found. Using system Python.
    echo If you see import errors, create a venv and install requirements.txt
)

echo.
echo Installing/checking dependencies...
pip install -r requirements.txt -q

echo.
echo Starting FastAPI server on http://localhost:8000
echo API Docs: http://localhost:8000/docs
echo Health:   http://localhost:8000/api/v1/health
echo.

python -m uvicorn app.main:app --host 0.0.0.0 --port 8000 --reload

pause
