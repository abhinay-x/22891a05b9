@echo off
echo Starting URL Shortener Backend Server...
echo.

cd "Backend Test Submission"

echo Installing dependencies...
call npm install

echo.
echo Starting mock server on port 5000...
node test-server.js

pause
