@echo off
title Doce Fatia Carol - Sistema
color 0D
echo.
echo  🎂  Iniciando sistema Doce Fatia Carol...
echo.

start "Dashboard" cmd /k "cd /d E:\jarvis\doce-fatia-carol\dashboard && node server.js"
timeout /t 2 /nobreak >nul
start "Vitrine" cmd /k "cd /d E:\jarvis\doce-fatia-carol\frontend && npm run dev"
timeout /t 4 /nobreak >nul

echo  ✅  Vitrine:    http://localhost:3001
echo  ✅  Dashboard:  http://localhost:3002
echo.
start "" "http://localhost:3002"
pause
