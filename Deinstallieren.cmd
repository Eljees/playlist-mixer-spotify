@echo off
title Playlist Mixer - Entfernen
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0uninstall.ps1"
echo.
pause
