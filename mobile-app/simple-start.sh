#!/bin/bash

echo "🚀 نقوة NUQWA - بدء مبسط"
echo "======================"

cd "$(dirname "$0")"

# Set environment variables
export EXPO_PROJECT_ID="b8f2c1a4-7d3e-4f2a-9c6b-1e5d8a3f7b2c"
export EXPO_OWNER="nuqwa-tech"

echo "📦 استخدام التكوين المبسط..."
echo "Project ID: $EXPO_PROJECT_ID"

# Start with simplified config
npx expo start --clear --host localhost