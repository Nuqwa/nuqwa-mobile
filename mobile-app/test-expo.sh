#!/bin/bash

echo "🔍 اختبار إعداد Expo"
echo "=================="

cd "$(dirname "$0")"

echo "1. فحص Node.js..."
node --version
npm --version

echo ""
echo "2. فحص Expo..."
if npx expo --version; then
    echo "✅ Expo CLI متوفر"
else
    echo "❌ تثبيت Expo CLI..."
    npm install -g @expo/cli
fi

echo ""
echo "3. فحص package.json..."
if [ -f "package.json" ]; then
    echo "✅ package.json موجود"
    grep -E '"expo":|"react":|"react-native":' package.json
else
    echo "❌ package.json غير موجود"
    exit 1
fi

echo ""
echo "4. فحص node_modules..."
if [ -d "node_modules" ]; then
    echo "✅ node_modules موجود"
else
    echo "❌ تثبيت المكتبات..."
    npm install --legacy-peer-deps
fi

echo ""
echo "5. اختبار بدء Expo..."
export EXPO_PROJECT_ID="b8f2c1a4-7d3e-4f2a-9c6b-1e5d8a3f7b2c"
export EXPO_OWNER="nuqwa-tech"

echo "المتغيرات:"
echo "EXPO_PROJECT_ID=$EXPO_PROJECT_ID"
echo "EXPO_OWNER=$EXPO_OWNER"

echo ""
echo "🚀 بدء Expo (إذا لم يظهر QR code، اضغط Ctrl+C وجرب البديل)..."
timeout 30s npx expo start --dev-client || {
    echo ""
    echo "⚠️  Expo لم يبدأ بشكل صحيح"
    echo ""
    echo "🔄 البدائل المتاحة:"
    echo "1. تطبيق الويب المباشر: افتح mobile-web-app.html"
    echo "2. جرب: npx expo start --tunnel"
    echo "3. جرب: npx expo start --localhost"
    echo ""
}