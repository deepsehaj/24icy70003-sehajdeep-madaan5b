@echo off
echo Installing dependencies...
call npm install
if errorlevel 1 (
  echo npm install failed. Check your internet connection and try again.
  pause
  exit /b 1
)
echo.
echo Starting server at http://localhost:3000
echo Open in browser: http://localhost:3000/view/students
echo Press Ctrl+C to stop.
echo.
call npm run dev
pause
