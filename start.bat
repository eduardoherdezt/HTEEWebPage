@echo off
REM Script para iniciar el portafolio desde Windows

cls
echo =============================================================
echo.
echo   🚀 Iniciando Portafolio Eduardo Hernandez
echo.
echo =============================================================
echo.

cd /d "%~dp0"

REM Verificar si existe node_modules
if not exist "node_modules" (
    echo 📦 Instalando dependencias...
    echo.
    call npm install
    echo.
)

echo 🌐 Abriendo http://localhost:3000
echo.
echo ======================================================
echo.
echo ⚠️  El servidor está corriendo
echo.
echo Abre tu navegador en: http://localhost:3000
echo.
echo Presiona Ctrl+C para detener el servidor
echo.
echo ======================================================
echo.

call npm run dev

pause
