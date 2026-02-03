```batch
@echo off
echo ========================================
echo  MONITOR DE REDE - INICIANDO...
echo ========================================
echo.

cd /d C:\MonitorRede

echo [1/3] Iniciando servidor backend...
start "Backend Server" cmd /k "node server/index.js"

echo [2/3] Aguardando 3 segundos...
timeout /t 3 /nobreak >nul

echo [3/3] Iniciando frontend...
cd client
npm run dev

pause
```