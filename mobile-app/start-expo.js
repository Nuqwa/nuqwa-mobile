#!/usr/bin/env node

const { spawn } = require('child_process');
const path = require('path');

console.log(`
🇸🇦 نقوة NUQWA - بدء خادم Expo
===============================

سيتم بدء خادم التطوير الآن...
`);

// Change to mobile-app directory
process.chdir(path.resolve(__dirname));

// Start Expo development server
const expo = spawn('npx', ['expo', 'start', '--clear'], {
  stdio: 'inherit',
  shell: false
});

expo.on('error', (error) => {
  console.error(`خطأ في بدء Expo: ${error.message}`);
  console.log(`
🔧 بدائل أخرى:

1. تثبيت Expo CLI عالمياً:
   npm install -g @expo/cli

2. استخدام النفق:
   npx expo start --tunnel

3. التطبيق المباشر:
   افتح mobile-app/mobile-web-app.html في المتصفح
  `);
});

expo.on('close', (code) => {
  console.log(`\nتم إغلاق خادم Expo برمز: ${code}`);
});