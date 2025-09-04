import React, { useState, useEffect } from 'react';
import { 
  BrowserRouter as Router, 
  Routes, 
  Route, 
  Navigate,
  createBrowserRouter,
  RouterProvider 
} from 'react-router-dom';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import Header from './components/Header';
import Login from './components/Login';
import Register from './components/Register';
import Dashboard from './components/Dashboard';
import LogTester from './components/LogTester';
import DataManager from './components/DataManager';
import UrlShortener from './components/UrlShortener';
import UrlAnalytics from './components/UrlAnalytics';
import ErrorBoundary from './components/ErrorBoundary';
import { Log } from './utils/loggingMiddleware';

const theme = createTheme({
  palette: {
    primary: {
      main: '#1976d2',
    },
    secondary: {
      main: '#dc004e',
    },
  },
});

function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const initializeApp = async () => {
      try {
        await Log('frontend', 'info', 'api', 'Application initializing');
        
        const token = localStorage.getItem('token');
        if (token) {
          // Verify token validity
          const response = await fetch('/api/auth/verify-token', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
            },
            body: JSON.stringify({ token }),
          });

          if (response.ok) {
            const data = await response.json();
            setUser(data.user);
            await Log('frontend', 'info', 'api', `User authenticated: ${data.user.email}`);
          } else {
            localStorage.removeItem('token');
            await Log('frontend', 'warn', 'api', 'Invalid token removed from storage');
          }
        }
        
        await Log('frontend', 'info', 'api', 'Application initialized successfully');
      } catch (error) {
        await Log('frontend', 'error', 'api', `App initialization error: ${error.message}`);
        console.error('App initialization error:', error);
      } finally {
        setLoading(false);
      }
    };

    initializeApp();
  }, []);

  const handleLogin = async (userData, token) => {
    try {
      localStorage.setItem('token', token);
      setUser(userData);
      await Log('frontend', 'info', 'api', `User logged in: ${userData.email}`);
    } catch (error) {
      await Log('frontend', 'error', 'api', `Login handling error: ${error.message}`);
    }
  };

  const handleLogout = async () => {
    try {
      localStorage.removeItem('token');
      setUser(null);
      await Log('frontend', 'info', 'api', 'User logged out successfully');
    } catch (error) {
      await Log('frontend', 'error', 'api', `Logout error: ${error.message}`);
    }
  };

  if (loading) {
    return (
      <div className="loading">
        <h2>Loading...</h2>
      </div>
    );
  }

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <ErrorBoundary>
        <Router future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
          <div className="App">
            <Header user={user} onLogout={handleLogout} />
            <Routes>
            <Route 
              path="/login" 
              element={
                user ? <Navigate to="/url-shortener" /> : <Login onLogin={handleLogin} />
              } 
            />
            <Route 
              path="/register" 
              element={
                user ? <Navigate to="/url-shortener" /> : <Register />
              } 
            />
            <Route 
              path="/dashboard" 
              element={
                user ? <Dashboard user={user} /> : <Navigate to="/login" />
              } 
            />
            <Route 
              path="/url-shortener" 
              element={<UrlShortener />} 
            />
            <Route 
              path="/url-analytics" 
              element={<UrlAnalytics />} 
            />
            <Route 
              path="/log-tester" 
              element={
                user ? <LogTester /> : <Navigate to="/login" />
              } 
            />
            <Route 
              path="/data-manager" 
              element={
                user ? <DataManager /> : <Navigate to="/login" />
              } 
            />
            <Route 
              path="/" 
              element={<Navigate to="/url-shortener" />} 
            />
          </Routes>
        </div>
      </Router>
      </ErrorBoundary>
    </ThemeProvider>
  );
}

export default App;
