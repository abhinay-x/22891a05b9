# HTTP URL Shortener Microservice with Logging Middleware

**Campus Hiring Evaluation Submission**  
**Student**: Pranay Kumar (Roll No: 22891a0595)  
**Email**: pranay2004indrakanti@gmail.com

A complete MERN stack URL shortener application with integrated logging middleware for Campus Hiring Evaluation.

## Project Structure

```
22891A0595/
├── Logging Middleware/           # Core reusable logging middleware
│   ├── index.js                 # Entry point for the middleware package
│   └── loggingMiddleware.js     # Main logging functionality
├── Backend Test Submission/     # Node.js/Express backend implementation
│   ├── middleware/
│   │   └── authMiddleware.js    # JWT authentication middleware
│   ├── models/
│   │   └── User.js              # User model with MongoDB integration
│   ├── routes/
│   │   ├── authRoutes.js        # Authentication endpoints
│   │   ├── dataRoutes.js        # Data management endpoints
│   │   └── userRoutes.js        # User management endpoints
│   ├── .env                     # Environment configuration
│   └── server.js                # Main server file
├── Frontend Test Submission/    # React frontend application
│   ├── public/
│   │   └── index.html           # HTML template
│   ├── src/
│   │   ├── components/          # React components
│   │   │   ├── Dashboard.js     # Main dashboard
│   │   │   ├── DataManager.js   # Data CRUD operations
│   │   │   ├── Header.js        # Navigation header
│   │   │   ├── Login.js         # User login form
│   │   │   ├── LogTester.js     # Logging middleware tester
│   │   │   └── Register.js      # User registration form
│   │   ├── utils/
│   │   │   └── loggingMiddleware.js # Frontend logging implementation
│   │   ├── App.js               # Main React application
│   │   ├── index.css            # Styling
│   │   └── index.js             # React entry point
│   └── package.json             # Frontend dependencies
└── package.json                 # Root package configuration
```

## Screenshots

### Application Interface

#### URL Shortener - Main Interface
![URL Shortener Main Interface](screenshots/url-shortener-main.png)
*Main URL shortening interface with form for creating short URLs*

#### URL Analytics Dashboard
![URL Analytics Dashboard](screenshots/url-analytics-dashboard.png)
*Comprehensive analytics dashboard showing click statistics and URL performance*


#### Dashboard Features
![User Dashboard](screenshots/user-dashboard.png)
*Protected user dashboard with URL management features*

#### URL Management
![URL List Management](screenshots/url-list-management.png)
*Complete URL list with management options and statistics*

### How to Capture Screenshots

To capture these screenshots for your application:

1. **Start the Application**
   ```bash
   # Terminal 1 - Backend
   cd "Backend Test Submission"
   node server.js
   
   # Terminal 2 - Frontend
   cd "Frontend Test Submission"
   npm start
   ```

2. **Navigate to Different Pages**
   - Main URL Shortener: `http://localhost:3000`
   - Login Page: `http://localhost:3000/login`
   - Registration Page: `http://localhost:3000/register`
   - Dashboard: `http://localhost:3000/dashboard` (after login)
   - Analytics: `http://localhost:3000/url-analytics`

3. **Screenshot Checklist**
   - [ ] `url-shortener-main.png` - Main interface with URL shortening form
   - [ ] `url-analytics-dashboard.png` - Analytics page with sample data
   - [ ] `login-interface.png` - Login form interface
   - [ ] `registration-interface.png` - Registration form
   - [ ] `user-dashboard.png` - Protected dashboard after login
   - [ ] `url-list-management.png` - URL management interface
   - [ ] `mobile-responsive.png` - Mobile view (use browser dev tools)
   - [ ] `detailed-analytics.png` - Detailed analytics for a specific URL

4. **Screenshot Tips**
   - Use browser's full-screen mode for clean captures
   - Include some sample data for better demonstration
   - For mobile screenshots, use browser dev tools (F12 → Device toolbar)
   - Save all images in the `screenshots/` folder
   - Use PNG format for better quality

5. **Sample Data for Screenshots**
   - Create a few test URLs with different shortcodes
   - Register a test user to show authenticated features
   - Click on some short URLs to generate analytics data

## Features

### URL Shortener Microservice
- **Create Short URLs**: POST `/api/shorturls` with URL, validity, and optional custom shortcode
- **URL Analytics**: GET `/api/shorturls/{shortcode}` for detailed statistics
- **URL Redirection**: Automatic redirection from `/{shortcode}` to original URL
- **Click Tracking**: Comprehensive analytics with source, location, and timestamp
- **Custom Shortcodes**: Support for user-defined alphanumeric shortcodes
- **Expiry Management**: Configurable validity periods (1 minute to 1 year)
- **Unique Shortcodes**: Globally unique shortcode generation

### Logging Middleware
- **Reusable Log Function**: `Log(stack, level, package, message)`
- **API Integration**: Sends logs to `http://20.244.56.144/evaluation-service/logs`
- **Multi-level Support**: debug, info, warn, error, fatal
- **Cross-platform**: Works in both backend and frontend environments
- **URL Shortener Integration**: Comprehensive logging for all URL operations

### Backend Features
- **Express.js Server**: RESTful API with comprehensive logging
- **MongoDB Integration**: URL storage with Mongoose schemas
- **JWT Authentication**: Secure token-based authentication
- **URL Management**: CRUD operations for shortened URLs
- **Analytics Engine**: Real-time click tracking and statistics
- **Validation**: Comprehensive input validation and error handling

### Frontend Features
- **React with Material UI**: Modern, responsive design
- **URL Shortener Interface**: Intuitive URL shortening form
- **Analytics Dashboard**: Detailed statistics and visualizations
- **Real-time Updates**: Live URL statistics and click tracking
- **Copy to Clipboard**: Easy sharing of shortened URLs
- **Responsive Design**: Mobile-friendly interface

## Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or cloud instance)
- npm or yarn package manager

### Backend Setup

1. **Install Dependencies**
   ```bash
   cd "Backend Test Submission"
   npm install
   ```

2. **Environment Configuration**
   Create or update `.env` file:
   ```env
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/campus_hiring_db
   JWT_SECRET=your_jwt_secret_key_here_change_in_production
   NODE_ENV=development
   ```

3. **Start MongoDB**
   Ensure MongoDB is running on your system

4. **Run Backend Server**
   ```bash
   npm run dev
   # or
   node server.js
   ```

### Frontend Setup

1. **Install Dependencies**
   ```bash
   cd "Frontend Test Submission"
   npm install
   ```

2. **Start Development Server**
   ```bash
   npm start
   ```

The frontend will be available at `http://localhost:3000` and will proxy API requests to the backend at `http://localhost:5000`.

## Usage

### URL Shortener Microservice

#### Creating Short URLs
```bash
# Basic URL shortening
curl -X POST http://localhost:5000/api/shorturls \
  -H "Content-Type: application/json" \
  -d '{"url": "https://www.google.com"}'

# With custom validity and shortcode
curl -X POST http://localhost:5000/api/shorturls \
  -H "Content-Type: application/json" \
  -d '{"url": "https://www.google.com", "validity": 60, "shortcode": "google1"}'
```

#### Getting URL Statistics
```bash
# Get analytics for a shortcode
curl http://localhost:5000/api/shorturls/google1
```

#### URL Redirection
```bash
# Access short URL (redirects to original)
curl -L http://localhost:5000/google1
```

### Logging Middleware

#### Backend Usage
```javascript
const { Log } = require('../Logging Middleware');

// URL shortening operations
await Log('backend', 'info', 'handler', 'URL shortening request received');
await Log('backend', 'error', 'handler', 'Invalid URL format provided');

// Click tracking
await Log('backend', 'info', 'handler', 'Click recorded for shortcode: abc123');

// Database operations
await Log('backend', 'debug', 'db', 'URL document saved to MongoDB');
```

#### Frontend Usage
```javascript
import { Log } from '../utils/loggingMiddleware';

// URL shortener interactions
await Log('frontend', 'info', 'api', 'URL shortening form submitted');
await Log('frontend', 'error', 'api', 'Failed to copy link to clipboard');

// Analytics viewing
await Log('frontend', 'info', 'api', 'Analytics page loaded for shortcode');
```

### API Endpoints

#### URL Shortener Microservice
- `POST /api/shorturls` - Create short URL
  - Body: `{"url": "https://example.com", "validity": 30, "shortcode": "optional"}`
  - Response: `{"shortLink": "http://localhost:5000/abc123", "expiry": "2025-09-04T11:36:00Z"}`
- `GET /api/shorturls/{shortcode}` - Get URL statistics
  - Response: Analytics data with clicks, sources, dates, etc.
- `GET /api/shorturls` - Get all URLs (for frontend display)
- `DELETE /api/shorturls/{shortcode}` - Deactivate URL
- `GET /{shortcode}` - Redirect to original URL (with click tracking)

#### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `POST /api/auth/verify-token` - Token verification

#### User Management
- `GET /api/users` - Get all users (admin only)
- `GET /api/users/profile` - Get user profile
- `PUT /api/users/profile` - Update user profile
- `DELETE /api/users/:userId` - Delete user (admin only)

#### Data Management
- `GET /api/data` - Get all data items
- `GET /api/data/:id` - Get specific data item
- `POST /api/data` - Create new data item
- `PUT /api/data/:id` - Update data item
- `DELETE /api/data/:id` - Delete data item

#### Testing
- `POST /api/test-log` - Test backend logging functionality
- `GET /health` - Health check endpoint

### Package Constraints

#### Allowed Packages
- **Backend**: cache, controller, cron_job, db, domain, handler, repository, route, service
- **Frontend**: api
- **Both**: auth, config, middleware, utils

#### Technology Stack
- **Backend**: Node.js, Express.js, MongoDB, Mongoose, JWT
- **Frontend**: React, JavaScript, Vanilla CSS
- **Logging**: Custom middleware with axios for API calls

## Testing

### Manual Testing
1. **Start both servers** (backend and frontend)
2. **Access URL Shortener** at `http://localhost:3000`
3. **Create short URLs** with different validity periods
4. **Test custom shortcodes** and auto-generation
5. **Click on short URLs** to test redirection and analytics
6. **View analytics** for detailed click statistics

### API Testing with Postman/Insomnia

#### Create Short URL
```bash
POST http://localhost:5000/api/shorturls
Content-Type: application/json

{
  "url": "https://www.example.com/very-long-url-path",
  "validity": 60,
  "shortcode": "example1"
}
```

#### Get URL Analytics
```bash
GET http://localhost:5000/api/shorturls/example1
```

#### Test URL Redirection
```bash
GET http://localhost:5000/example1
# Should redirect to https://www.example.com/very-long-url-path
```

#### Test Logging
```bash
POST http://localhost:5000/api/test-log
Authorization: Bearer YOUR_JWT_TOKEN
Content-Type: application/json

{
  "level": "info",
  "package": "handler",
  "message": "Test URL shortener logging"
}
```

## Log Levels

- **debug**: Detailed information for debugging
- **info**: General information about application flow
- **warn**: Warning messages for potential issues
- **error**: Error conditions that don't stop the application
- **fatal**: Critical errors that may cause application failure

## Security Features

- **JWT Authentication**: Secure token-based authentication
- **Password Hashing**: bcrypt for secure password storage
- **Input Validation**: Server-side validation for all inputs
- **CORS Configuration**: Cross-origin resource sharing setup
- **Environment Variables**: Secure configuration management

## Development Notes

- **No External Algorithm Libraries**: Backend follows the constraint of not using external algorithm libraries
- **Vanilla CSS**: Frontend uses vanilla CSS instead of frameworks
- **TypeScript/JavaScript**: Implemented in JavaScript for compatibility
- **Error Handling**: Comprehensive error handling with logging
- **Responsive Design**: Mobile-friendly user interface

## Deployment Considerations

1. **Environment Variables**: Update production environment variables
2. **Database**: Configure production MongoDB instance
3. **CORS**: Update CORS settings for production domains
4. **Logging**: Monitor logs through the evaluation service
5. **Security**: Use strong JWT secrets and HTTPS in production

## Troubleshooting

### Common Issues

1. **MongoDB Connection**: Ensure MongoDB is running and accessible
2. **Port Conflicts**: Check if ports 3000 and 5000 are available
3. **CORS Errors**: Verify proxy configuration in frontend package.json
4. **JWT Errors**: Check JWT secret configuration in .env file
5. **Logging API**: Verify network connectivity to evaluation service

### Debug Mode
Enable debug logging by setting appropriate log levels in the application.

## License

This project is developed for the Campus Hiring Evaluation by Afford Medical Technologies Private Limited.

---

**Note**: This implementation follows all the technical constraints and requirements specified in the Campus Hiring Evaluation guidelines.
