Write-Host "====================================================================" -ForegroundColor Cyan
Write-Host "      CAMPUS PLACEMENT & INTERNSHIP MANAGEMENT PORTAL               " -ForegroundColor Yellow
Write-Host "====================================================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "Launching full-stack system through ONE SINGLE MAIN URL:" -ForegroundColor White
Write-Host "          >>>>>>   http://localhost:5173   <<<<<<" -ForegroundColor Green
Write-Host ""

$baseDir = Split-Path -Parent $MyInvocation.MyCommand.Path

# 1. Start Internal Backend in minimized window
Write-Host "[1/3] Starting Internal Backend API Service..." -ForegroundColor Gray
Start-Process cmd -ArgumentList "/k", "cd /d `"$baseDir\backend`" && if not exist node_modules (npm install) && npm run dev" -WindowStyle Minimized

# 2. Start Frontend in minimized window
Write-Host "[2/3] Starting Web Application Portal..." -ForegroundColor Gray
Start-Process cmd -ArgumentList "/k", "cd /d `"$baseDir\frontend`" && if not exist node_modules (npm install) && npm run dev" -WindowStyle Minimized

# 3. Wait and open browser at the single main URL
Write-Host "[3/3] Opening browser at http://localhost:5173 ..." -ForegroundColor Cyan
Start-Sleep -Seconds 6
Start-Process "http://localhost:5173"

Write-Host ""
Write-Host "====================================================================" -ForegroundColor Green
Write-Host " System is now live at: http://localhost:5173" -ForegroundColor Green
Write-Host " Flow: Login -> Register -> Login -> Dashboard -> Sign Out" -ForegroundColor Yellow
Write-Host "====================================================================" -ForegroundColor Green
