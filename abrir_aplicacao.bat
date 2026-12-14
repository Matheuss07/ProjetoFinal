@echo off
title Consultor & Simulador Offline ARQC - Time 7
cd /d "%~dp0app"
echo ============================================================
echo   Aplicacao ARQC Time 7 (100%% Offline / Modo Aviao)
echo   Servidor: http://127.0.0.1:3007
echo   (Mantenha esta janela aberta enquanto usa a aplicacao)
echo ============================================================
start /b cmd /c "timeout /t 1 /nobreak >nul & start "" http://127.0.0.1:3007"
node servidor_local.js
pause
