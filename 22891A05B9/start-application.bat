@echo off
echo Starting URL Shortener Microservice Application...
echo.

echo Installing Backend Dependencies...
cd "Backend Test Submission"
call npm install
if %errorlevel% neq 0 (
    echo Failed to install backend dependencies
    pause
    exit /b 1
)

echo.
echo Installing Frontend Dependencies...
cd "..\Frontend Test Submission"
call npm install
if %errorlevel% neq 0 (
    echo Failed to install frontend dependencies
    pause
    exit /b 1
)

echo.
echo Starting Backend Server (Port 5000)...
cd "..\Backend Test Submission"
start "Backend Server" cmd /k "npm start"

echo Waiting for backend to start...
timeout /t 5 /nobreak >nul

echo.
echo Starting Frontend Server (Port 3000)...
cd "..\Frontend Test Submission"
start "Frontend Server" cmd /k "npm start"

echo.
echo Application is starting...
echo Backend: http://localhost:5000
echo Frontend: http://localhost:3000
echo.
echo Press any key to run tests...
pause

echo.
echo Running Application Tests...
cd ..
node test-url-shortener.js

echo.
echo Testing Evaluation Credentials...
node test-evaluation-credentials.js

echo.
echo All tests completed!
pause
