@echo off
title Campus Placement Portal
cls
echo ====================================================================
echo      CAMPUS PLACEMENT & INTERNSHIP MANAGEMENT PORTAL
echo ====================================================================
echo.
echo Launching through ONE SINGLE MAIN URL:
echo.
echo           >>>>>>   http://localhost:5173   <<<<<<
echo.
echo ====================================================================

set "PROJECT_DIR=%~dp0"

echo [1/3] Starting Backend API Service (port 5000)...
start "Campus Portal - Backend Service" cmd /k "cd /d "%PROJECT_DIR%backend" && npm run dev"

echo [2/3] Starting Web Application Portal (port 5173)...
start "Campus Portal - Web Application" cmd /k "cd /d "%PROJECT_DIR%frontend" && npm run dev"

echo [3/3] Opening your browser at http://localhost:5173 ...
timeout /t 3 >nul
start http://localhost:5173

echo.
echo ====================================================================
echo Both services are now running!
echo Access the complete application at: http://localhost:5173
echo ====================================================================
echo.
echo Press any key to close this launcher window (servers stay running).
pause >nul
