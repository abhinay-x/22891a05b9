// Campus Hiring Evaluation Credentials
// Student: Pranay Kumar (Roll No: 22891a0595)
// Email: pranay2004indrakanti@gmail.com

module.exports = {
  EVALUATION_CREDENTIALS: {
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
  },
  
  // API Configuration for Evaluation Service
  EVALUATION_API: {
    baseURL: 'http://20.244.56.144/evaluation-service',
    logsEndpoint: '/logs',
    timeout: 10000,
    retryAttempts: 3
  },
  
  // Headers for API requests with company access token
  getAuthHeaders: function() {
    return {
      'Content-Type': 'application/json',
      'Authorization': `${this.EVALUATION_CREDENTIALS.tokenType} ${this.EVALUATION_CREDENTIALS.accessToken}`,
      'X-Client-ID': this.EVALUATION_CREDENTIALS.clientID,
      'X-Access-Code': this.EVALUATION_CREDENTIALS.accessCode,
      'X-Roll-Number': this.EVALUATION_CREDENTIALS.rollNo,
      'X-Student-Email': this.EVALUATION_CREDENTIALS.email,
      'X-Student-Name': this.EVALUATION_CREDENTIALS.name
    };
  },
  
  // Check if access token is still valid
  isTokenValid: function() {
    const currentTime = Math.floor(Date.now() / 1000);
    return currentTime < this.EVALUATION_CREDENTIALS.expiresIn;
  }
};
