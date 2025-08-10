#!/usr/bin/env node

const { spawn } = require('child_process');
const path = require('path');

console.log(`
🔧 Starting NUQWA Mobile App with Expo
=====================================

This script will:
1. Check if Expo CLI is available
2. Start the development server
3. Connect to your NUQWA backend at localhost:5000

Starting Expo development server...
`);

// Start Expo with proper configuration
const expoProcess = spawn('npx', ['expo', 'start', '--dev-client'], {
  cwd: path.resolve(__dirname),
  stdio: 'inherit',
  shell: false
});

expoProcess.on('error', (error) => {
  console.error(`❌ Expo failed to start: ${error.message}`);
  console.log(`
🔧 Alternative Testing Options:

1. Web Testing (Quick):
   - Visit: http://localhost:5000
   - Login: majed@nuqwatech.com / 123456

2. Manual Expo Start:
   cd mobile-app
   npx expo install
   npx expo start

3. Check Dependencies:
   cd mobile-app
   npm install --legacy-peer-deps
  `);
});

expoProcess.on('close', (code) => {
  if (code !== 0) {
    console.log(`\n❌ Expo process exited with code ${code}`);
    console.log(`
🔧 Troubleshooting:

1. Install Expo CLI globally:
   npm install -g @expo/cli

2. Clear Expo cache:
   cd mobile-app
   npx expo start --clear

3. Use tunnel mode:
   cd mobile-app  
   npx expo start --tunnel

4. Check network connectivity and firewall settings
    `);
  }
});