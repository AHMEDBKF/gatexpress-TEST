#!/bin/bash

# Quick Production Build Script - Minimal Version
echo "🚀 Creating minimal production build..."

# Create basic eslint config if it doesn't exist
if [ ! -f ".eslintrc.json" ]; then
    echo '{"extends": "next/core-web-vitals"}' > .eslintrc.json
    echo "✅ Created basic ESLint config"
fi

# Try to build
echo "📦 Building application..."
npm run build

if [ $? -eq 0 ]; then
    echo "✅ Build successful!"
    echo ""
    echo "🎉 Your production build is ready!"
    echo "📂 Files in .next folder"
    echo ""
    echo "🚀 To start production server:"
    echo "   npm start"
    echo ""
    echo "📡 To deploy:"
    echo "   - Upload .next folder to your server"
    echo "   - Copy package.json, next.config.mjs"
    echo "   - Run 'npm install --production'"
    echo "   - Run 'npm start'"
else
    echo "❌ Build failed. Check errors above."
    echo ""
    echo "🔧 To fix:"
    echo "   1. Install missing dependencies when network is available"
    echo "   2. Fix TypeScript errors"
    echo "   3. Re-run build"
fi
