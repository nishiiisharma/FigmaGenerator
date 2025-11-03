#!/bin/bash

echo "🚀 Starting Figma Document Processor Web App..."
echo

cd web-frontend

echo "📦 Installing dependencies..."
npm install
if [ $? -ne 0 ]; then
    echo "❌ Failed to install dependencies"
    exit 1
fi

echo
echo "📦 Installing client dependencies..."
cd client
npm install
if [ $? -ne 0 ]; then
    echo "❌ Failed to install client dependencies"
    exit 1
fi

cd ..

echo
echo "🎉 Setup complete! Starting the application..."
echo
echo "🌐 The web app will be available at: http://localhost:5000"
echo "📖 Press Ctrl+C to stop the server"
echo

npm run dev
