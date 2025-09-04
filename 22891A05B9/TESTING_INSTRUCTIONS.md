# URL Shortener Application Testing Instructions

## Quick Start Guide

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or cloud instance)
- Git

### Method 1: Automated Startup (Recommended)
```bash
# Run the automated startup script
./start-application.bat
```

### Method 2: Manual Startup

#### Step 1: Install Dependencies
```bash
# Backend dependencies
cd "Backend Test Submission"
npm install

# Frontend dependencies  
cd "../Frontend Test Submission"
npm install
```

#### Step 2: Configure Environment
```bash
# Copy and configure environment variables
cd "../Backend Test Submission"
cp .env.example .env
# Edit .env with your MongoDB URI and other settings
```

#### Step 3: Start Services
```bash
# Terminal 1: Start Backend (Port 5000)
cd "Backend Test Submission"
npm start

# Terminal 2: Start Frontend (Port 3000)
cd "Frontend Test Submission" 
npm start
```

### Method 3: Testing Without UI

#### Test Logging Middleware
```bash
node test-evaluation-credentials.js
```

#### Test URL Shortener APIs
```bash
node test-url-shortener.js
```

## Application URLs
- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:5000
- **Health Check**: http://localhost:5000/health

## API Endpoints

### URL Shortening
- `POST /api/shorturls` - Create short URL
- `GET /api/shorturls` - List all URLs
- `GET /api/shorturls/:shortcode` - Get URL analytics
- `DELETE /api/shorturls/:shortcode` - Delete URL
- `GET /:shortcode` - Redirect to original URL

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `GET /api/auth/verify` - Verify token

## Testing Scenarios

### 1. URL Shortening Test
```bash
curl -X POST http://localhost:5000/api/shorturls \
  -H "Content-Type: application/json" \
  -d '{
    "url": "https://www.google.com",
    "validity": 60,
    "shortcode": "test123"
  }'
```

### 2. URL Redirection Test
```bash
curl -I http://localhost:5000/test123
```

### 3. Analytics Test
```bash
curl http://localhost:5000/api/shorturls/test123
```

## Evaluation Service Integration

The application automatically sends logs to:
- **Endpoint**: http://20.244.56.144/evaluation-service/logs
- **Student**: Pranay Kumar (22891a0595)
- **Email**: pranay2004indrakanti@gmail.com

## Troubleshooting

### Common Issues
1. **Port already in use**: Change ports in .env file
2. **MongoDB connection**: Verify MONGODB_URI in .env
3. **CORS errors**: Ensure backend is running on port 5000

### Verification Steps
1. Check backend health: `GET /health`
2. Verify MongoDB connection in server logs
3. Test logging middleware with test scripts
4. Confirm frontend can reach backend APIs

## Features to Test

### Core Functionality
- [x] URL shortening with auto-generated codes
- [x] Custom shortcode validation
- [x] URL expiry and validity
- [x] Click tracking and analytics
- [x] URL redirection with logging

### Frontend Features
- [x] Material UI interface
- [x] URL creation form
- [x] URL list with actions
- [x] Copy to clipboard
- [x] Analytics dashboard
- [x] Error handling and notifications

### Logging Integration
- [x] Backend API logging
- [x] Frontend interaction logging
- [x] Evaluation service integration
- [x] Student credential authentication

## Success Criteria
✅ Backend server starts on port 5000  
✅ Frontend React app starts on port 3000  
✅ MongoDB connection established  
✅ URL shortening works with custom/auto codes  
✅ URL redirection functions properly  
✅ Analytics tracking operational  
✅ Logging middleware sends to evaluation service  
✅ All test scripts pass without errors
