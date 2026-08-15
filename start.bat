@echo off
chcp 65001 >nul
cd /d "%~dp0"

where node >nul 2>nul
if errorlevel 1 (
  echo.
  echo  Node.js nao encontrado. Instale o Node em https://nodejs.org e tente de novo.
  echo.
  pause
  exit /b 1
)

echo Iniciando Deutsch Lerner...
start "Deutsch Lerner" /min cmd /c "node server.js & pause"
timeout /t 1 /nobreak >nul
start "" http://localhost:4321
exit /b 0
