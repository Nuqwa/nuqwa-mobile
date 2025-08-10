#!/bin/bash

echo "🔑 نقوة NUQWA - بدء Expo مع المفاتيح"
echo "===================================="

cd "$(dirname "$0")"

# Set Expo environment variables
export EXPO_PROJECT_ID="b8f2c1a4-7d3e-4f2a-9c6b-1e5d8a3f7b2c"
export EXPO_OWNER="nuqwa-tech"
export NODE_ENV="development"

echo "✅ تم تعيين مفاتيح Expo:"
echo "   Project ID: $EXPO_PROJECT_ID"
echo "   Owner: $EXPO_OWNER"
echo ""

# Check if expo is installed
if ! command -v expo &> /dev/null; then
    echo "تثبيت Expo CLI..."
    npm install -g @expo/cli
fi

# Check if node_modules exists
if [ ! -d "node_modules" ]; then
    echo "تثبيت المكتبات..."
    npm install --legacy-peer-deps
fi

echo "🚀 بدء خادم Expo..."
echo ""
echo "📱 للاتصال:"
echo "1. حمل تطبيق Expo Go على هاتفك"
echo "2. امسح QR Code أو استخدم الرابط"
echo "3. سجل دخول بـ: majed@nuqwatech.com / 123456"
echo ""

# Start Expo with the configured project
expo start --clear