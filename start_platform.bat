@echo off
REM ==============================================================================
REM Interview IQ — Windows Platform Launcher
REM ==============================================================================
title Interview IQ Full-Stack Platform
cd /d "%~dp0"

echo ====================================================================
echo    Interview IQ - Launching Full Platform via Node.js
echo ====================================================================
echo.

node dev.js

if %ERRORLEVEL% NEQ 0 (
    echo.
    echo [ERROR] Platform launcher exited with error code %ERRORLEVEL%.
    echo Please ensure Node.js 20.19+ or 22.12+ and Python 3.9-3.12 are installed.
    echo Python 3.12 is recommended. Install it from https://www.python.org/downloads/.
    pause
)
