@echo off
chcp 65001 >nul
setlocal
cd /d "%~dp0"

echo ==================================================
echo   MANGAI Studio - Arranque Local (Genko / Sumi)
echo ==================================================

if not exist "node_modules" (
  echo [1/3] Instalando dependencias con npm.cmd...
  call npm.cmd install
  if errorlevel 1 (
    echo Error al instalar dependencias.
    pause
    exit /b 1
  )
)

if not exist ".env.local" (
  if exist ".env.example" (
    echo [2/3] Creando .env.local desde .env.example...
    copy /Y ".env.example" ".env.local" >nul
  )
)

echo [3/3] Abriendo http://localhost:3000 y levantando Next.js...
start "" cmd /c "timeout /t 4 /nobreak >nul && start "" http://localhost:3000"
call npm.cmd run dev
