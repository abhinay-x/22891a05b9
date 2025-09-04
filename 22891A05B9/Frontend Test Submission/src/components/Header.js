import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Box,
  Container
} from '@mui/material';
import {
  Link as LinkIcon,
  Analytics,
  Dashboard,
  BugReport,
  Storage,
  Login,
  PersonAdd
} from '@mui/icons-material';

const Header = ({ user, onLogout }) => {
  const navigate = useNavigate();
  const location = useLocation();

  const handleNavigation = (path) => {
    navigate(path);
  };

  return (
    <AppBar position="static" elevation={2}>
      <Container maxWidth="lg">
        <Toolbar>
          <LinkIcon sx={{ mr: 2 }} />
          <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
            URL Shortener Microservice
          </Typography>
          
          <Box sx={{ display: 'flex', gap: 1 }}>
            <Button
              color="inherit"
              startIcon={<LinkIcon />}
              onClick={() => handleNavigation('/url-shortener')}
              variant={location.pathname === '/url-shortener' ? 'outlined' : 'text'}
            >
              Shortener
            </Button>
            
            <Button
              color="inherit"
              startIcon={<Analytics />}
              onClick={() => handleNavigation('/url-analytics')}
              variant={location.pathname === '/url-analytics' ? 'outlined' : 'text'}
            >
              Analytics
            </Button>
            
            {user && (
              <>
                <Button
                  color="inherit"
                  startIcon={<Dashboard />}
                  onClick={() => handleNavigation('/dashboard')}
                  variant={location.pathname === '/dashboard' ? 'outlined' : 'text'}
                >
                  Dashboard
                </Button>
                
                <Button
                  color="inherit"
                  startIcon={<BugReport />}
                  onClick={() => handleNavigation('/log-tester')}
                  variant={location.pathname === '/log-tester' ? 'outlined' : 'text'}
                >
                  Log Tester
                </Button>
                
                <Button
                  color="inherit"
                  startIcon={<Storage />}
                  onClick={() => handleNavigation('/data-manager')}
                  variant={location.pathname === '/data-manager' ? 'outlined' : 'text'}
                >
                  Data Manager
                </Button>
                
                <Button
                  color="inherit"
                  onClick={onLogout}
                  variant="outlined"
                >
                  Logout ({user.username})
                </Button>
              </>
            )}
            
            {!user && (
              <>
                <Button
                  color="inherit"
                  startIcon={<Login />}
                  onClick={() => handleNavigation('/login')}
                  variant={location.pathname === '/login' ? 'outlined' : 'text'}
                >
                  Login
                </Button>
                
                <Button
                  color="inherit"
                  startIcon={<PersonAdd />}
                  onClick={() => handleNavigation('/register')}
                  variant={location.pathname === '/register' ? 'outlined' : 'text'}
                >
                  Register
                </Button>
              </>
            )}
          </Box>
        </Toolbar>
      </Container>
    </AppBar>
  );
};

export default Header;
