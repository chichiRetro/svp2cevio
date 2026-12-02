@echo off
setlocal
set "SV=%APPDATA%\Dreamtonics\Synthesizer V Studio 2"
set "DEST=%SV%\scripts\svp2cevio"
if not exist "%SV%" (
  echo [ERROR] Synthesizer V Studio 2 was not found:
  echo   %SV%
  echo Please copy scripts\BakeAIPitch.js manually. See index.html.
  pause
  exit /b 1
)
if not exist "%DEST%" mkdir "%DEST%"
copy /Y "%~dp0scripts\BakeAIPitch.js" "%DEST%\BakeAIPitch.js" >nul
if errorlevel 1 (
  echo [ERROR] Copy failed.
  pause
  exit /b 1
)
echo Installed to:
echo   %DEST%
echo.
echo In Synthesizer V: Scripts - Rescan Scripts.
start "" "%~dp0index.html"
pause
