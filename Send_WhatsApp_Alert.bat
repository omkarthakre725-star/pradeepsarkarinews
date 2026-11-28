@echo off
title Pradeep Sarkari News - WhatsApp Broadcaster
chcp 65001 > nul
cls
echo ========================================================
echo   PRADEEP SARKARI NEWS - WHATSAPP BROADCASTER
echo ========================================================
echo.
echo [1] Taaza Sarkari Bharti WhatsApp Group me bhejein
echo [2] WhatsApp Test Message bhejein
echo [3] Bahar niklein (Exit)
echo.
set /p opt="Kripya number chunein (1-3): "

if "%opt%"=="1" (
    echo.
    python whatsapp_broadcast.py
)
if "%opt%"=="2" (
    echo.
    python whatsapp_broadcast.py --test
)

echo.
echo ========================================================
echo [Ho gaya!] Window band karne ke liye koi bhi button dabayein...
pause > nul
