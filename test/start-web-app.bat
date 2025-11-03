@echo off
echo 🚀 Starting Figma Document Processor Web App...
echo.

cd web-frontend

echo 📦 Installing dependencies...
call npm install
if errorlevel 1 (
    echo ❌ Failed to install dependencies
    pause
    exit /b 1
)

echo.
echo 📦 Installing client dependencies...
cd client
call npm install
if errorlevel 1 (
    echo ❌ Failed to install client dependencies
    pause
    exit /b 1
)

cd ..

echo.
echo 🎉 Setup complete! Starting the application...
echo.
echo 🌐 The web app will be available at: http://localhost:5000
echo 📖 Press Ctrl+C to stop the server
echo.

call npm run dev
