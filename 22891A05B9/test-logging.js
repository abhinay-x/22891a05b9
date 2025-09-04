const { Log } = require('./Logging Middleware');

async function testLoggingMiddleware() {
  console.log('Testing Campus Hiring Logging Middleware...\n');

  const testCases = [
    { stack: 'backend', level: 'info', package: 'handler', message: 'Test log from backend handler' },
    { stack: 'frontend', level: 'debug', package: 'api', message: 'Test debug log from frontend API' },
    { stack: 'backend', level: 'warn', package: 'auth', message: 'Test warning from authentication module' },
    { stack: 'frontend', level: 'error', package: 'api', message: 'Test error log from frontend' },
    { stack: 'backend', level: 'fatal', package: 'service', message: 'Test fatal error from backend service' }
  ];

  for (let i = 0; i < testCases.length; i++) {
    const test = testCases[i];
    console.log(`Test ${i + 1}: ${test.stack}/${test.level}/${test.package}`);
    
    try {
      const result = await Log(test.stack, test.level, test.package, test.message);
      console.log('✅ Success:', result.success ? 'Log sent successfully' : 'Failed');
      if (result.logID) {
        console.log('📝 Log ID:', result.logID);
      }
    } catch (error) {
      console.log('❌ Error:', error.error || error.message);
    }
    
    console.log('---');
    
    // Add delay between requests
    await new Promise(resolve => setTimeout(resolve, 1000));
  }

  console.log('Testing completed!');
}

// Run the test
testLoggingMiddleware().catch(console.error);
