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
echo Activation du module SQLite pour Node.js 22.5 a 22.12...
node --experimental-sqlite src\server.mjs
if errorlevel 1 (
  echo.
  echo Le demarrage a echoue. Verifiez la version de Node.js avec : node --version
  echo Version minimale requise : Node.js 22.5.
)
pause
