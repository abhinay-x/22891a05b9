// Error handling utility for React components
// Prevents [object Object] errors by properly serializing error messages

/**
 * Safely extracts error message from various error types
 * @param {Error|Object|string} error - The error to extract message from
 * @returns {string} - Human readable error message
 */
export const getErrorMessage = (error) => {
  if (!error) return 'Unknown error occurred';
  
  // If it's already a string, return it
  if (typeof error === 'string') return error;
  
  // If it's an Error object with message
  if (error.message) return error.message;
  
  // If it's an axios error with response data
  if (error.response?.data?.message) return error.response.data.message;
  if (error.response?.data?.error) return error.response.data.error;
  
  // If it's a fetch error
  if (error.name === 'TypeError' && error.message.includes('fetch')) {
    return 'Network connection error. Please check your internet connection.';
  }
  
  // If it's a JSON parsing error
  if (error.name === 'SyntaxError' && error.message.includes('JSON')) {
    return 'Server response format error. Please try again.';
  }
  
  // Try to stringify the error object safely
  try {
    return JSON.stringify(error, Object.getOwnPropertyNames(error));
  } catch {
    return 'An unexpected error occurred';
  }
};

/**
 * Enhanced logging function that handles error serialization
 * @param {Function} logFunction - The logging function to call
 * @param {string} level - Log level
 * @param {string} context - Context information
 * @param {Error|Object|string} error - The error to log
 */
export const logError = async (logFunction, level, context, error) => {
  const errorMessage = getErrorMessage(error);
  try {
    await logFunction('frontend', level, context, errorMessage);
  } catch (logErr) {
    // Fallback to console if logging fails
    console.error(`[${level.toUpperCase()}] ${context}: ${errorMessage}`);
  }
};

/**
 * React error boundary helper
 * @param {Error} error - React error
 * @param {Object} errorInfo - React error info
 * @returns {string} - Formatted error message
 */
export const formatReactError = (error, errorInfo) => {
  const message = getErrorMessage(error);
  const stack = errorInfo?.componentStack || error?.stack || '';
  
  return `React Error: ${message}\nComponent Stack: ${stack.slice(0, 200)}...`;
};

/**
 * Network error handler
 * @param {Error} error - Network error
 * @returns {string} - User-friendly error message
 */
export const handleNetworkError = (error) => {
  if (!navigator.onLine) {
    return 'You are offline. Please check your internet connection.';
  }
  
  if (error.code === 'NETWORK_ERROR' || error.message.includes('Network Error')) {
    return 'Network error. Please check your connection and try again.';
  }
  
  if (error.code === 'TIMEOUT' || error.message.includes('timeout')) {
    return 'Request timed out. Please try again.';
  }
  
  return getErrorMessage(error);
};

export default {
  getErrorMessage,
  logError,
  formatReactError,
  handleNetworkError
};
