@echo off
setlocal
cd /d "%~dp0"
if exist "%TEMP%\travel-tools\node-v22.22.0-win-x64\node.exe" set "PATH=%TEMP%\travel-tools\node-v22.22.0-win-x64;%PATH%"
where npm.cmd >nul 2>nul || (
    echo Install Node.js 22.12 or later with npm, then try again.
    pause
    exit /b 1
)
if not exist node_modules\.bin\vite.cmd (
    call npm.cmd ci || exit /b 1
)
call npm.cmd run dev -- --open
