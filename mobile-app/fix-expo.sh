#!/bin/bash

echo "🔧 نقوة NUQWA - إصلاح اتصال Expo"
echo "================================"

cd mobile-app

echo "1. تنظيف الملفات القديمة..."
rm -rf node_modules package-lock.json .expo

echo "2. تثبيت المكتبات الأساسية..."
npm install --legacy-peer-deps

echo "3. فحص تثبيت Expo..."
if ! npx expo --version; then
    echo "تثبيت Expo CLI..."
    npm install -g @expo/cli
fi

echo "4. بدء خادم Expo..."
echo "سيتم فتح QR code للاتصال بالهاتف"
echo ""
echo "📱 للاتصال:"
echo "- حمل تطبيق Expo Go على هاتفك"
echo "- امسح الرمز المربع (QR Code)"
echo "- أو استخدم الرابط المحلي"
echo ""

npx expo start --dev-client