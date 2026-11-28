@echo off
title Pradeep Sarkari News - Telegram Sender
chcp 65001 > nul
cls
echo ========================================================
echo   PRADEEP SARKARI NEWS - TELEGRAM SENDER
echo ========================================================
echo.
echo [1] Sabhi Sarkari Bharti dobara bhejein (Resend All Vacancies)
echo [2] Haal hi ki Top 5 Bharti dobara bhejein (Resend Top 5)
echo [3] RRC Railway Apprentice Alert bhejein (Last Date: 11 Dec)
echo [4] MP Police 7500 & Answer Key Alert bhejein
echo [5] Apna manchaaha message type karke bhejein (Custom Message)
echo [6] Bahar niklein (Exit)
echo.
set /p opt="Kripya number chunein (1-6): "

if "%opt%"=="1" (
    echo.
    python send_telegram.py --vacancies
)
if "%opt%"=="2" (
    echo.
    python send_telegram.py --resend
)
if "%opt%"=="3" (
    echo.
    python send_telegram.py --rrc
)
if "%opt%"=="4" (
    echo.
    python send_telegram.py --mp-police
)
if "%opt%"=="5" (
    echo.
    set /p mymsg="Apna message yahan type karein aur Enter dabayein: "
    python send_telegram.py "%mymsg%"
)

echo.
echo ========================================================
echo [Ho gaya!] Window band karne ke liye koi bhi button dabayein...
pause > nul
