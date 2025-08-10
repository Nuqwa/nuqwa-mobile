#!/bin/bash

echo "🔧 نقوة NUQWA - إصلاح وتشغيل Expo"
echo "==============================="

cd "$(dirname "$0")"

# Clean start
echo "1. تنظيف الملفات..."
rm -rf .expo node_modules package-lock.json

# Create working package.json
echo "2. إنشاء package.json صحيح..."
cat > package.json << 'EOF'
{
  "name": "nuqwa-mobile",
  "version": "1.0.0",
  "main": "node_modules/expo/AppEntry.js",
  "scripts": {
    "start": "expo start",
    "android": "expo start --android",
    "ios": "expo start --ios"
  },
  "dependencies": {
    "expo": "~49.0.23",
    "react": "18.2.0",
    "react-native": "0.72.6",
    "@expo/vector-icons": "^13.0.0",
    "@react-navigation/native": "^6.1.17",
    "@react-navigation/bottom-tabs": "^6.5.20",
    "@react-navigation/stack": "^6.3.29",
    "react-native-screens": "~3.22.0",
    "react-native-safe-area-context": "4.6.3",
    "react-native-gesture-handler": "~2.12.0",
    "expo-status-bar": "~1.6.0",
    "expo-constants": "~14.4.2",
    "axios": "^1.5.0",
    "react-query": "^3.39.3"
  },
  "devDependencies": {
    "@babel/core": "^7.20.0"
  },
  "private": true
}
EOF

# Install dependencies
echo "3. تثبيت المكتبات..."
npm install --legacy-peer-deps --no-fund --no-audit

# Set environment
echo "4. تعيين متغيرات البيئة..."
export EXPO_PROJECT_ID="b8f2c1a4-7d3e-4f2a-9c6b-1e5d8a3f7b2c"
export EXPO_OWNER="nuqwa-tech"

echo ""
echo "🚀 بدء Expo..."
echo "سيظهر QR code الآن..."
echo ""

# Start Expo
npx expo start --clear