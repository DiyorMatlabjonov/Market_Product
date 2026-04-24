@echo off
setlocal

cd /d "%~dp0"

set "NODE_DIR=C:\Program Files\nodejs"
if exist "%NODE_DIR%\node.exe" (
  set "PATH=%NODE_DIR%;%PATH%"
) else (
  set "PATH=%CD%\.tools\node-v22.22.2-win-x64;%PATH%"
)

if not exist ".mongo-data\db" mkdir ".mongo-data\db"

echo Starting MongoDB...
start "MongoDB" cmd /k ".tools\mongodb-win32-x86_64-windows-8.0.20\bin\mongod.exe --dbpath .mongo-data\db --bind_ip 127.0.0.1 --port 27017"

timeout /t 3 /nobreak >nul

echo Starting backend...
start "Server" cmd /k "cd /d %CD% && npm run dev:server"

echo Starting client...
start "Client" cmd /k "cd /d %CD% && npm run dev:client"

echo Starting admin...
start "Admin" cmd /k "cd /d %CD% && npm run dev:admin"

echo.
echo Client: http://127.0.0.1:5173
echo Admin:  http://127.0.0.1:5174
echo API:    http://127.0.0.1:5000/api/health
echo.
echo Close this window if everything started.

endlocal
