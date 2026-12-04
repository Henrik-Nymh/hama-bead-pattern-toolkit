@echo off
rem Starts the Hama bead pattern tool on this computer. Needs Python 3 (python.org).
cd /d "%~dp0"
where py >nul 2>nul
if %errorlevel%==0 (
  py -3 server.py %*
) else (
  python server.py %*
)
if errorlevel 1 (
  echo.
  echo Python was not found, or the server stopped with an error.
  echo Install Python 3 from https://www.python.org/downloads/ and tick "Add python.exe to PATH".
)
pause
