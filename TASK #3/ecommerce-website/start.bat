@echo off
echo Starting E-commerce MERN Application...
echo ========================================

REM Check if MongoDB is running (basic check)
tasklist /FI "IMAGENAME eq mongod.exe" 2>NUL | find /I "mongod.exe" >NUL
if "%ERRORLEVEL%" NEQ "0" (
    echo MongoDB is not running. Please start MongoDB first.
    echo On Windows: Start MongoDB from Services or run "net start MongoDB"
    pause
    exit /b 1
)

echo MongoDB is running ✓

REM Install backend dependencies
echo Installing backend dependencies...
cd backend
call npm install
if %ERRORLEVEL% NEQ 0 (
    echo Backend installation failed!
    pause
    exit /b 1
)

REM Install frontend dependencies
echo Installing frontend dependencies...
cd ..\frontend
call npm install
if %ERRORLEVEL% NEQ 0 (
    echo Frontend installation failed!
    pause
    exit /b 1
)

echo All dependencies installed successfully ✓

REM Start backend server
echo Starting backend server...
start "Backend Server" cmd /k "cd ..\backend && npm start"

REM Wait a bit for backend to start
timeout /t 5 /nobreak >nul

REM Start frontend server
echo Starting frontend server...
start "Frontend Server" cmd /k "cd frontend && npm start"

echo ========================================
echo Application started successfully!
echo Backend: http://localhost:5000
echo Frontend: http://localhost:3000
echo ========================================
echo Both servers are running in separate windows.
echo Press any key to close this window...
pause >nul
