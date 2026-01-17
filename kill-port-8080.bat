@echo off
echo Checking processes using port 8080...
netstat -ano | findstr :8080
echo.
echo Killing processes on port 8080...
for /f "tokens=5" %%a in ('netstat -ano ^| findstr :8080') do taskkill /PID %%a /F
echo Port 8080 cleared.
pause