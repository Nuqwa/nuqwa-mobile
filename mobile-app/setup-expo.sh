#!/bin/bash

echo "🇸🇦 نقوة NUQWA - إعداد Expo كامل"
echo "==============================="

# Navigate to mobile app directory
cd "$(dirname "$0")"

echo "1. تنظيف البيئة..."
rm -rf node_modules package-lock.json .expo .expo-shared

echo "2. تحديث package.json..."
cat > package.json << 'EOF'
{
  "name": "nuqwa-mobile",
  "version": "1.0.0",
  "main": "node_modules/expo/AppEntry.js",
  "scripts": {
    "start": "expo start",
    "android": "expo start --android",
    "ios": "expo start --ios",
    "web": "expo start --web",
    "tunnel": "expo start --tunnel"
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
    "expo-linear-gradient": "~12.3.0",
    "expo-font": "~11.4.0",
    "expo-splash-screen": "~0.20.5",
    "expo-constants": "~14.4.2",
    "react-query": "^3.39.3",
    "react-native-paper": "^5.12.3",
    "axios": "^1.5.0"
  },
  "devDependencies": {
    "@babel/core": "^7.20.0",
    "@types/react": "~18.2.14",
    "typescript": "^5.1.3"
  },
  "private": true
}
EOF

echo "3. تثبيت المكتبات..."
npm install --legacy-peer-deps

echo "4. تثبيت Expo CLI وإعداد المشروع..."
npm install -g @expo/cli eas-cli

echo "5. تكوين Expo Project..."
export EXPO_PROJECT_ID="b8f2c1a4-7d3e-4f2a-9c6b-1e5d8a3f7b2c"
export EXPO_OWNER="nuqwa-tech"

echo "6. بدء خادم Expo..."
echo ""
echo "📱 للاتصال بهاتفك:"
echo "- حمل تطبيق Expo Go"
echo "- امسح QR Code"
echo "- أو استخدم الرابط"
echo ""

expo start --clear