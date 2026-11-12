@echo off
cd /d "%~dp0"
if not exist .env (
  echo Copia .env.example como .env y completa los datos antes de iniciar Mercury.
  pause
  exit /b 1
)
start "Mercury Watchdog" /min node --env-file=.env src/watchdog.js
call npm start
pause
