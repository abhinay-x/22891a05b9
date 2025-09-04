// Simple test to verify Node.js and basic functionality
console.log('🔍 Testing Basic Node.js Functionality...\n');

console.log('✅ Node.js is working');
console.log('📅 Current Time:', new Date().toISOString());
console.log('🌐 Node Version:', process.version);
console.log('📁 Current Directory:', process.cwd());

// Test basic modules
try {
  const fs = require('fs');
  const path = require('path');
  
  console.log('✅ File system module loaded');
  console.log('✅ Path module loaded');
  
  // Check if our files exist
  const files = [
    'Backend Test Submission/server.js',
    'Frontend Test Submission/package.json',
    'Logging Middleware/loggingMiddleware.js'
  ];
  
  console.log('\n📋 Checking Project Files:');
  files.forEach(file => {
    if (fs.existsSync(file)) {
      console.log(`✅ ${file}`);
    } else {
      console.log(`❌ ${file} - NOT FOUND`);
    }
  });
  
} catch (error) {
  console.log('❌ Error loading modules:', error.message);
}

console.log('\n🎯 Basic functionality test completed!');
