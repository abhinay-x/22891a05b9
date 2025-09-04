// Evaluation Service Integration with Company Access Token
// Student: Pranay Kumar (Roll No: 22891a0595)

const EVALUATION_CONFIG = {
  baseURL: 'http://20.244.56.144/evaluation-service',
  credentials: {
    email: 'pranay2004indrakanti@gmail.com',
    name: 'pranay kumar',
    rollNo: '22891a0595',
    accessCode: 'YzuJeU',
    clientID: 'a7df4b69-3601-4107-88b2-284d55211cf8',
    clientSecret: 'scRpERFTjmzBhDxC',
    // Company provided access token
    accessToken: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiJwcmFuYXkyMDA0aW5kcmFrYW50aUBnbWFpbC5jb20iLCJleHAiOjE3NTY5Njk5NjUsImlhdCI6MTc1Njk2OTA2NSwiaXNzIjoiQWZmb3JkIE1lZGljYWwgVGVjaG5vbG9naWVzIFByaXZhdGUgTGltaXRlZCIsImp0aSI6IjgyZGE3YzA2LWQxZjgtNGJiMy05ZWMzLTZmNzk5NjY5NzFlYiIsImxvY2FsZSI6ImVuLUlOIiwibmFtZSI6InByYW5heSBrdW1hciIsInN1YiI6ImE3ZGY0YjY5LTM2MDEtNDEwNy04OGIyLTI4NGQ1NTIxMWNmOCJ9LCJlbWFpbCI6InByYW5heTIwMDRpbmRyYWthbnRpQGdtYWlsLmNvbSIsIm5hbWUiOiJwcmFuYXkga3VtYXIiLCJyb2xsTm8iOiIyMjg5MWEwNTk1IiwiYWNjZXNzQ29kZSI6Ill6dUplVSIsImNsaWVudElEIjoiYTdkZjRiNjktMzYwMS00MTA3LTg4YjItMjg0ZDU1MjExY2Y4IiwiY2xpZW50U2VjcmV0Ijoic2NScEVSRlRqbXpCaER4QyJ9.BVpEPSt0KQNClhNSgZUL8QjLx6vPHB10ycjoZd-ldh8',
    tokenType: 'Bearer',
    expiresIn: 1756969965
  }
};

// Check if access token is still valid
export const isTokenValid = () => {
  const currentTime = Math.floor(Date.now() / 1000);
  return currentTime < EVALUATION_CONFIG.credentials.expiresIn;
};

// Get authentication headers for evaluation service
export const getEvaluationHeaders = () => {
  return {
    'Content-Type': 'application/json',
    'Authorization': `${EVALUATION_CONFIG.credentials.tokenType} ${EVALUATION_CONFIG.credentials.accessToken}`,
    'X-Client-ID': EVALUATION_CONFIG.credentials.clientID,
    'X-Access-Code': EVALUATION_CONFIG.credentials.accessCode,
    'X-Roll-Number': EVALUATION_CONFIG.credentials.rollNo,
    'X-Student-Email': EVALUATION_CONFIG.credentials.email,
    'X-Student-Name': EVALUATION_CONFIG.credentials.name
  };
};

// Send log to evaluation service
export const sendLogToEvaluationService = async (logData) => {
  try {
    if (!isTokenValid()) {
      console.warn('Evaluation service token has expired');
      return { success: false, error: 'Token expired' };
    }

    const response = await fetch(`${EVALUATION_CONFIG.baseURL}/logs`, {
      method: 'POST',
      headers: getEvaluationHeaders(),
      body: JSON.stringify({
        ...logData,
        clientID: EVALUATION_CONFIG.credentials.clientID,
        rollNo: EVALUATION_CONFIG.credentials.rollNo,
        email: EVALUATION_CONFIG.credentials.email,
        timestamp: new Date().toISOString()
      })
    });

    if (response.ok) {
      const result = await response.json();
      return { success: true, data: result };
    } else {
      const error = await response.text();
      return { success: false, error: `HTTP ${response.status}: ${error}` };
    }
  } catch (error) {
    return { success: false, error: error.message };
  }
};

// Test evaluation service connection
export const testEvaluationService = async () => {
  try {
    const testLog = {
      stack: 'frontend',
      level: 'info',
      package: 'auth',
      message: 'Testing evaluation service connection with company access token'
    };

    const result = await sendLogToEvaluationService(testLog);
    return result;
  } catch (error) {
    return { success: false, error: error.message };
  }
};

export default {
  isTokenValid,
  getEvaluationHeaders,
  sendLogToEvaluationService,
  testEvaluationService,
  config: EVALUATION_CONFIG
};
