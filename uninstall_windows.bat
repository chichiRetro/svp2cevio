@echo off
set "DEST=%APPDATA%\Dreamtonics\Synthesizer V Studio 2\scripts\svp2cevio"
if exist "%DEST%" rmdir /S /Q "%DEST%"
echo Uninstalled. In Synthesizer V: Scripts - Rescan Scripts.
pause
