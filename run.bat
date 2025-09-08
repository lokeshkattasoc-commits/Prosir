@echo off
echo ========================================
echo    PROJEXX - Government Exam Processor
echo ========================================
echo.

echo Starting PROJEXX application...
echo.

REM Check if Python is installed
python --version >nul 2>&1
if errorlevel 1 (
    echo Python is not installed or not in PATH.
    echo Please install Python 3.8 or higher.
    echo.
    echo Opening website in browser...
    start index.html
    pause
    exit /b 1
)

echo Python found. Installing dependencies...
pip install -r requirements.txt

echo.
echo Starting Flask backend...
start /B python app.py

echo.
echo Waiting for backend to start...
timeout /t 3 /nobreak >nul

echo.
echo Starting web server...
python -m http.server 8000

echo.
echo PROJEXX is now running!
echo Frontend: http://localhost:8000
echo Backend:  http://localhost:5000
echo.
echo Press Ctrl+C to stop the server.
pause
