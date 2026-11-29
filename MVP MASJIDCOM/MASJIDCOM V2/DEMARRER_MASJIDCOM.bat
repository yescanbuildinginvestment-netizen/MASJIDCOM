@echo off
cd /d "%~dp0"
where node >nul 2>nul
if errorlevel 1 (
  echo Node.js 22.5 ou superieur n'est pas installe.
  echo Installez Node.js depuis https://nodejs.org puis relancez ce fichier.
  pause
  exit /b 1
)
echo Demarrage de MASJIDCOM...
node src\server.mjs
pause
