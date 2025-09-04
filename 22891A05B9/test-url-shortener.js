const axios = require('axios');
const { Log } = require('./Logging Middleware');

const BASE_URL = 'http://localhost:5000';

async function testUrlShortenerMicroservice() {
  console.log('🚀 Testing HTTP URL Shortener Microservice with Logging Middleware...\n');

  const testCases = [
    {
      name: 'Create Short URL - Basic',
      method: 'POST',
      url: `${BASE_URL}/api/shorturls`,
      data: {
        url: 'https://www.google.com'
      }
    },
    {
      name: 'Create Short URL - With Custom Shortcode and Validity',
      method: 'POST',
      url: `${BASE_URL}/api/shorturls`,
      data: {
        url: 'https://www.github.com/microsoft/vscode',
        validity: 120,
        shortcode: 'vscode1'
      }
    },
    {
      name: 'Create Short URL - Invalid URL',
      method: 'POST',
      url: `${BASE_URL}/api/shorturls`,
      data: {
        url: 'not-a-valid-url'
      }
    },
    {
      name: 'Create Short URL - Duplicate Shortcode',
      method: 'POST',
      url: `${BASE_URL}/api/shorturls`,
      data: {
        url: 'https://www.example.com',
        shortcode: 'vscode1'
      }
    }
  ];

  let createdShortcodes = [];

  for (let i = 0; i < testCases.length; i++) {
    const test = testCases[i];
    console.log(`📋 Test ${i + 1}: ${test.name}`);
    
    try {
      await Log('backend', 'info', 'handler', `Testing: ${test.name}`);
      
      const response = await axios({
        method: test.method,
        url: test.url,
        data: test.data,
        validateStatus: () => true // Accept any status code
      });

      console.log(`   Status: ${response.status}`);
      console.log(`   Response:`, JSON.stringify(response.data, null, 2));
      
      if (response.status === 201 && response.data.shortcode) {
        createdShortcodes.push(response.data.shortcode);
        console.log(`   ✅ Short URL created: ${response.data.shortLink}`);
      } else if (response.status >= 400) {
        console.log(`   ⚠️  Expected error: ${response.data.error}`);
      }
      
    } catch (error) {
      await Log('backend', 'error', 'handler', `Test failed: ${error.message}`);
      console.log(`   ❌ Error: ${error.message}`);
    }
    
    console.log('   ---');
    await new Promise(resolve => setTimeout(resolve, 1000));
  }

  // Test analytics for created shortcodes
  console.log('\n📊 Testing URL Analytics...\n');
  
  for (const shortcode of createdShortcodes) {
    console.log(`📈 Getting analytics for shortcode: ${shortcode}`);
    
    try {
      const response = await axios.get(`${BASE_URL}/api/shorturls/${shortcode}`);
      console.log(`   Status: ${response.status}`);
      console.log(`   Analytics:`, JSON.stringify(response.data, null, 2));
      console.log(`   ✅ Analytics retrieved successfully`);
    } catch (error) {
      console.log(`   ❌ Analytics error: ${error.message}`);
    }
    
    console.log('   ---');
    await new Promise(resolve => setTimeout(resolve, 1000));
  }

  // Test URL redirection (simulation)
  console.log('\n🔗 Testing URL Redirection...\n');
  
  for (const shortcode of createdShortcodes) {
    console.log(`🔀 Testing redirection for shortcode: ${shortcode}`);
    
    try {
      const response = await axios.get(`${BASE_URL}/${shortcode}`, {
        maxRedirects: 0,
        validateStatus: (status) => status === 301 || status === 302
      });
      
      console.log(`   Status: ${response.status}`);
      console.log(`   Location: ${response.headers.location}`);
      console.log(`   ✅ Redirection working correctly`);
    } catch (error) {
      if (error.response && (error.response.status === 301 || error.response.status === 302)) {
        console.log(`   Status: ${error.response.status}`);
        console.log(`   Location: ${error.response.headers.location}`);
        console.log(`   ✅ Redirection working correctly`);
      } else {
        console.log(`   ❌ Redirection error: ${error.message}`);
      }
    }
    
    console.log('   ---');
    await new Promise(resolve => setTimeout(resolve, 1000));
  }

  // Test logging middleware
  console.log('\n🔍 Testing Logging Middleware...\n');
  
  const loggingTests = [
    { stack: 'backend', level: 'info', package: 'handler', message: 'URL shortener test completed successfully' },
    { stack: 'frontend', level: 'debug', package: 'api', message: 'Frontend analytics request processed' },
    { stack: 'backend', level: 'warn', package: 'service', message: 'URL approaching expiry time' },
    { stack: 'backend', level: 'error', package: 'handler', message: 'Invalid shortcode format detected' }
  ];

  for (let i = 0; i < loggingTests.length; i++) {
    const logTest = loggingTests[i];
    console.log(`📝 Logging Test ${i + 1}: ${logTest.stack}/${logTest.level}/${logTest.package}`);
    
    try {
      const result = await Log(logTest.stack, logTest.level, logTest.package, logTest.message);
      console.log(`   ✅ Success: Log sent to evaluation service`);
      if (result.logID) {
        console.log(`   📝 Log ID: ${result.logID}`);
      }
    } catch (error) {
      console.log(`   ❌ Logging Error: ${error.error || error.message}`);
    }
    
    console.log('   ---');
    await new Promise(resolve => setTimeout(resolve, 1000));
  }

  console.log('\n🎉 URL Shortener Microservice Testing Completed!');
  console.log(`📊 Created ${createdShortcodes.length} short URLs for testing`);
  console.log('📝 All logging middleware tests executed');
  console.log('\n🔗 Test your short URLs in a browser:');
  createdShortcodes.forEach(shortcode => {
    console.log(`   - http://localhost:5000/${shortcode}`);
  });
}

// Run the comprehensive test
testUrlShortenerMicroservice().catch(console.error);
