import axios from 'axios';

// Configuration for the Test Server API
const API_CONFIG = {
  baseURL: 'http://20.244.56.144/evaluation-service',
  endpoint: '/logs',
  timeout: 5000
};

// Campus Hiring Evaluation Credentials with Company Access Token
const EVALUATION_CREDENTIALS = {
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
};

/**
 * Frontend Logging Middleware - Core Log Function
 * @param {string} stack - "backend" or "frontend"
 * @param {string} level - "debug", "info", "warn", "error", "fatal"
 * @param {string} package - Context-specific package name
 * @param {string} message - Descriptive log message
 * @returns {Promise<Object>} Response from the logging API
 */
export async function Log(stack, level, packageName, message) {
  // Validate input parameters
  if (!stack || !level || !packageName || !message) {
    throw new Error('All parameters (stack, level, package, message) are required');
  }

  // Validate stack parameter
  const validStacks = ['backend', 'frontend'];
  if (!validStacks.includes(stack)) {
    throw new Error('Stack must be either "backend" or "frontend"');
  }

  // Validate level parameter
  const validLevels = ['debug', 'info', 'warn', 'error', 'fatal'];
  if (!validLevels.includes(level)) {
    throw new Error('Level must be one of: debug, info, warn, error, fatal');
  }

  // Prepare log data with evaluation credentials
  const logData = {
    stack: stack,
    level: level,
    package: packageName,
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `${EVALUATION_CREDENTIALS.tokenType} ${EVALUATION_CREDENTIALS.accessToken}`,
      'X-Client-ID': EVALUATION_CREDENTIALS.clientID,
      'X-Access-Code': EVALUATION_CREDENTIALS.accessCode,
      'X-Roll-Number': EVALUATION_CREDENTIALS.rollNo,
      'X-Student-Email': EVALUATION_CREDENTIALS.email,
      'X-Student-Name': EVALUATION_CREDENTIALS.name
    },
    message: message,
    timestamp: new Date().toISOString()
  };

  // Check if external logging is enabled
  if (!API_CONFIG.enabled) {
    // Log locally only when external service is disabled
    console.log(`[${level.toUpperCase()}] ${stack}/${packageName}: ${message}`);
    return {
      success: true,
      logID: `local-${Date.now()}`,
      message: 'Logged locally (external service disabled)',
      timestamp: new Date().toISOString(),
      originalData: logData
    };
  }

  try {
    // Make API call to Test Server with authentication
    const response = await axios.post(
      `${API_CONFIG.baseURL}${API_CONFIG.endpoint}`,
      logData,
      {
        headers: {
          'Content-Type': 'application/json'
        },
        timeout: API_CONFIG.timeout
      }
    );

    // Handle successful response (Status Code: 200)
    if (response.status === 200) {
      const result = {
        success: true,
        logID: response.data.logID || null,
        message: response.data.message || 'Log created successfully',
        timestamp: new Date().toISOString(),
        originalData: logData
      };

      // Optional: Log to console for debugging
      console.log(`[${level.toUpperCase()}] ${stack}/${packageName}: ${message}`);
      
      return result;
    } else {
      throw new Error(`Unexpected response status: ${response.status}`);
    }

  } catch (error) {
    // Handle API errors silently to prevent CORS spam
    const errorMessage = error.response?.data?.message || error.message || 'Logging service unavailable';
    const errorResult = {
      success: false,
      error: errorMessage,
      timestamp: new Date().toISOString(),
      originalData: logData
    };

    // Only log to console in development mode to reduce noise
    if (process.env.NODE_ENV === 'development') {
      console.warn(`[WARN] External logging failed for ${stack}/${packageName}: ${errorMessage}`);
    }
    
    // Return error result instead of throwing to prevent cascading errors
    return errorResult;
  }
}

/**
 * Convenience methods for different log levels
 */
export const LoggerUtils = {
  debug: (stack, packageName, message) => Log(stack, 'debug', packageName, message),
  info: (stack, packageName, message) => Log(stack, 'info', packageName, message),
  warn: (stack, packageName, message) => Log(stack, 'warn', packageName, message),
  error: (stack, packageName, message) => Log(stack, 'error', packageName, message),
  fatal: (stack, packageName, message) => Log(stack, 'fatal', packageName, message)
};
