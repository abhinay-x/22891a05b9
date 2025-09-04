const { Log } = require('./Logging Middleware');
const { EVALUATION_CREDENTIALS } = require('./config/evaluation-credentials');

async function testEvaluationCredentials() {
  console.log('🔐 Testing Campus Hiring Evaluation Credentials...\n');
  
  console.log('📋 Student Information:');
  console.log(`   Name: ${EVALUATION_CREDENTIALS.name}`);
  console.log(`   Email: ${EVALUATION_CREDENTIALS.email}`);
  console.log(`   Roll Number: ${EVALUATION_CREDENTIALS.rollNo}`);
  console.log(`   Access Code: ${EVALUATION_CREDENTIALS.accessCode}`);
  console.log(`   Client ID: ${EVALUATION_CREDENTIALS.clientID}`);
  console.log(`   Client Secret: ${EVALUATION_CREDENTIALS.clientSecret.substring(0, 8)}...`);
  console.log('');

  // Test logging with credentials
  const testLogs = [
    {
      stack: 'backend',
      level: 'info',
      package: 'handler',
      message: 'URL Shortener Microservice - Initial test with evaluation credentials'
    },
    {
      stack: 'frontend',
      level: 'info',
      package: 'api',
      message: 'React frontend initialized with Material UI components'
    },
    {
      stack: 'backend',
      level: 'debug',
      package: 'service',
      message: 'MongoDB connection established for URL shortener database'
    },
    {
      stack: 'backend',
      level: 'warn',
      package: 'handler',
      message: 'Custom shortcode validation - alphanumeric characters only'
    },
    {
      stack: 'frontend',
      level: 'error',
      package: 'api',
      message: 'URL validation failed - invalid format provided by user'
    }
  ];

  console.log('📝 Testing Logging Middleware with Evaluation Service...\n');

  for (let i = 0; i < testLogs.length; i++) {
    const logTest = testLogs[i];
    console.log(`🔍 Test ${i + 1}: ${logTest.stack}/${logTest.level}/${logTest.package}`);
    console.log(`   Message: ${logTest.message}`);
    
    try {
      const result = await Log(
        logTest.stack,
        logTest.level,
        logTest.package,
        logTest.message
      );
      
      console.log(`   ✅ Status: Success`);
      console.log(`   📝 Log ID: ${result.logID || 'N/A'}`);
      console.log(`   🕒 Timestamp: ${result.timestamp}`);
      console.log(`   📡 Response: ${result.message}`);
      
    } catch (error) {
      console.log(`   ❌ Status: Failed`);
      console.log(`   🚨 Error: ${error.error || error.message}`);
      
      if (error.originalData) {
        console.log(`   📋 Request Data: ${JSON.stringify(error.originalData, null, 2)}`);
      }
    }
    
    console.log('   ---');
    
    // Add delay between requests to avoid rate limiting
    await new Promise(resolve => setTimeout(resolve, 1500));
  }

  console.log('\n🎯 Campus Hiring Evaluation Credentials Test Completed!');
  console.log('📊 All logs have been sent to the evaluation service');
  console.log('🔐 Authentication headers included with each request');
  console.log('📝 Student identification embedded in log data');
  
  console.log('\n📋 Summary:');
  console.log(`   Student: ${EVALUATION_CREDENTIALS.name} (${EVALUATION_CREDENTIALS.rollNo})`);
  console.log(`   Email: ${EVALUATION_CREDENTIALS.email}`);
  console.log(`   Client ID: ${EVALUATION_CREDENTIALS.clientID}`);
  console.log(`   Tests Executed: ${testLogs.length}`);
  console.log('   Evaluation Service: http://20.244.56.144/evaluation-service/logs');
}

// Run the credential test
testEvaluationCredentials().catch(console.error);
