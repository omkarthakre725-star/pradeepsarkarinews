@echo off
TITLE Pradeep Sarkari News - Auto Updater
color 0A
echo ========================================================
echo   PRADEEP SARKARI NEWS - 24x7 AUTOMATIC SARKARI UPDATER
echo ========================================================
echo.
echo Running automatic sync for Government Jobs, Admit Cards, and Results...
echo.

python auto_updater.py

echo.
echo ========================================================
echo   Auto-update finished successfully!
echo ========================================================
timeout /t 5
