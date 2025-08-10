#!/bin/bash

echo "🆔 نقوة NUQWA - بدء مع Project ID الجديد"
echo "======================================"

cd "$(dirname "$0")"

# Set new environment variables
export EXPO_PROJECT_ID="cce4eb88-f618-4419-b1f4-c250be7019f4"
export EXPO_OWNER="nuqwa-tech"

echo "✅ تم تحديث Project ID:"
echo "   الجديد: $EXPO_PROJECT_ID"
echo ""

# Clean Expo cache
echo "🧹 تنظيف cache..."
rm -rf .expo

echo "🚀 بدء خادم Expo مع المعرف الجديد..."
echo ""
echo "📱 للاتصال:"
echo "1. حمل تطبيق Expo Go"
echo "2. امسح QR Code"
echo "3. سجل دخول: majed@nuqwatech.com / 123456"
echo ""

# Start Expo with new project ID
npx expo start --clear --host localhost