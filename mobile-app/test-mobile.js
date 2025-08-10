#!/usr/bin/env node

// Simple test server for NUQWA mobile app
const express = require('express');
const path = require('path');

const app = express();
const PORT = 19000; // Expo default port

// Enable CORS for mobile testing
app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*');
  res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
  res.header('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept, Authorization');
  if (req.method === 'OPTIONS') {
    res.sendStatus(200);
  } else {
    next();
  }
});

// Serve static files
app.use(express.static(__dirname));

// Main app entry
app.get('/', (req, res) => {
  res.send(`
    <h1>🇸🇦 NUQWA Mobile App Server</h1>
    <p>Mobile app development server is running!</p>
    <h2>Test Options:</h2>
    <ul>
      <li><a href="/test-web" target="_blank">Web Test (Browser)</a></li>
      <li>📱 <strong>Phone Testing:</strong> 
        <br>1. Install "Expo Go" app on your phone
        <br>2. Scan QR code: <img src="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgZmlsbD0iIzFEQjU4NCIvPjx0ZXh0IHg9IjUwIiB5PSI1NSIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0id2hpdGUiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIxMiI+UVIgQ29kZTwvdGV4dD48L3N2Zz4=" alt="QR Code">
        <br>3. Or go to: exp://$(hostname):19000
      </li>
    </ul>
    <h2>Features Ready:</h2>
    <ul>
      <li>✅ Authentication (Login/Signup)</li>
      <li>✅ Saudi Art Marketplace</li>
      <li>✅ Heritage Cultural Content</li>
      <li>✅ User Profiles & Settings</li>
      <li>✅ Search & Discovery</li>
      <li>✅ Arabic RTL Support</li>
    </ul>
    <p><strong>Credentials:</strong> majed@nuqwatech.com / 123456</p>
  `);
});

// Test web version
app.get('/test-web', (req, res) => {
  res.redirect('http://localhost:5000');
});

// API proxy to main server
app.use('/api', (req, res) => {
  const url = `http://localhost:5000${req.originalUrl}`;
  // Simple proxy logic would go here
  res.json({ message: 'Connect to main NUQWA API at localhost:5000' });
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`
🇸🇦 NUQWA Mobile Development Server
====================================
🔗 http://localhost:${PORT}
📱 Mobile: exp://localhost:${PORT}
🌐 Web Test: http://localhost:5000

Ready for testing!
`);
});