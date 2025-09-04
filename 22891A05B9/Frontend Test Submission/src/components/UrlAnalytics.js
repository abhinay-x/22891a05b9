import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  Container,
  Paper,
  Typography,
  Box,
  Alert,
  Card,
  CardContent,
  Grid,
  Chip,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  CircularProgress,
  Button,
  Divider
} from '@mui/material';
import {
  Timeline,
  TrendingUp,
  Language,
  AccessTime,
  Link as LinkIcon
} from '@mui/icons-material';
import { Log } from '../utils/loggingMiddleware';

const UrlAnalytics = () => {
  const [searchParams] = useSearchParams();
  const shortcode = searchParams.get('shortcode');
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [shortcodeInput, setShortcodeInput] = useState('');

  useEffect(() => {
    if (shortcode) {
      fetchAnalytics();
    } else {
      // Show input form to enter shortcode manually
      setLoading(false);
    }
  }, [shortcode]);

  const fetchAnalyticsByCode = async (code) => {
    try {
      await Log('frontend', 'info', 'api', `Fetching analytics for shortcode: ${code}`);
      
      const response = await fetch(`/api/shorturls/${code}`);
      const data = await response.json();

      if (response.ok) {
        setAnalytics(data);
        await Log('frontend', 'info', 'api', `Analytics loaded for shortcode: ${code}`);
      } else {
        await Log('frontend', 'error', 'api', `Failed to fetch analytics: ${data.error}`);
        setError(data.error || 'Failed to fetch analytics');
      }
    } catch (error) {
      const errorMessage = error.message || 'Unknown error occurred';
      await Log('frontend', 'error', 'api', `Analytics fetch error: ${errorMessage}`);
      setError('Network error while fetching analytics');
    } finally {
      setLoading(false);
    }
  };

  const fetchAnalytics = async () => {
    try {
      await Log('frontend', 'info', 'api', `Fetching analytics for shortcode: ${shortcode}`);
      
      const response = await fetch(`/api/shorturls/${shortcode}`);
      const data = await response.json();

      if (response.ok) {
        setAnalytics(data);
        setError('');
        await Log('frontend', 'info', 'api', `Analytics fetched successfully for: ${shortcode}`);
      } else {
        await Log('frontend', 'error', 'api', `Failed to fetch analytics: ${data.error}`);
        setError(data.error || 'Failed to fetch analytics');
      }
    } catch (error) {
      await Log('frontend', 'error', 'api', `Analytics fetch error: ${error.message}`);
      setError('Network error while fetching analytics');
    } finally {
      setLoading(false);
    }
  };

  const handleManualFetch = async () => {
    if (!shortcodeInput.trim()) {
      setError('Please enter a shortcode');
      return;
    }
    
    setLoading(true);
    setError('');
    await fetchAnalyticsByCode(shortcodeInput.trim());
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleString();
  };

  if (loading) {
    return (
      <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
        <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '50vh' }}>
          <CircularProgress size={60} />
        </Box>
      </Container>
    );
  }

  // If no shortcode and no analytics data, show input form
  if (!shortcode && !analytics) {
    return (
      <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
        <Typography variant="h3" component="h1" gutterBottom align="center">
          URL Analytics
        </Typography>
        
        <Typography variant="h6" color="textSecondary" align="center" sx={{ mb: 4 }}>
          Enter a shortcode to view analytics
        </Typography>

        {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

        <Paper elevation={3} sx={{ p: 3, maxWidth: 500, mx: 'auto' }}>
          <Box sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
            <input
              type="text"
              placeholder="Enter shortcode (e.g., short1, abc123)"
              value={shortcodeInput}
              onChange={(e) => setShortcodeInput(e.target.value)}
              style={{
                flex: 1,
                padding: '12px',
                border: '1px solid #ddd',
                borderRadius: '4px',
                fontSize: '16px'
              }}
              onKeyPress={(e) => e.key === 'Enter' && handleManualFetch()}
            />
            <Button 
              variant="contained" 
              onClick={handleManualFetch}
              disabled={loading}
              sx={{ minWidth: '120px' }}
            >
              {loading ? <CircularProgress size={20} /> : 'Get Analytics'}
            </Button>
          </Box>
          
          <Typography variant="body2" color="textSecondary" sx={{ mt: 2, textAlign: 'center' }}>
            You can find shortcodes in the URL shortener page or from your shortened URLs
          </Typography>
        </Paper>
      </Container>
    );
  }

  if (error) {
    return (
      <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
        <Alert severity="error">{error}</Alert>
        <Box sx={{ mt: 2, display: 'flex', gap: 2 }}>
          <Button variant="contained" onClick={() => window.history.back()}>
            Go Back
          </Button>
          <Button variant="outlined" onClick={() => { setError(''); setAnalytics(null); }}>
            Try Another Shortcode
          </Button>
        </Box>
      </Container>
    );
  }

  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      <Typography variant="h3" component="h1" gutterBottom align="center">
        URL Analytics
      </Typography>
      
      <Typography variant="h6" color="textSecondary" align="center" sx={{ mb: 4 }}>
        Detailed statistics for shortcode: <strong>{analytics?.shortcode}</strong>
      </Typography>

      {/* URL Information */}
      <Paper elevation={3} sx={{ p: 3, mb: 4 }}>
        <Typography variant="h5" gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <LinkIcon />
          URL Information
        </Typography>
        
        <Grid container spacing={3}>
          <Grid item xs={12} md={6}>
            <Box sx={{ mb: 2 }}>
              <Typography variant="subtitle2" color="textSecondary">
                Original URL
              </Typography>
              <Typography variant="body1" sx={{ wordBreak: 'break-all' }}>
                {analytics.originalUrl}
              </Typography>
            </Box>
            
            <Box sx={{ mb: 2 }}>
              <Typography variant="subtitle2" color="textSecondary">
                Short URL
              </Typography>
              <Typography variant="body1" color="primary">
                {window.location.origin}/{analytics.shortcode}
              </Typography>
            </Box>
          </Grid>
          
          <Grid item xs={12} md={6}>
            <Box sx={{ mb: 2 }}>
              <Typography variant="subtitle2" color="textSecondary">
                Created At
              </Typography>
              <Typography variant="body1">
                {formatDate(analytics.createdAt)}
              </Typography>
            </Box>
            
            <Box sx={{ mb: 2 }}>
              <Typography variant="subtitle2" color="textSecondary">
                Expires At
              </Typography>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <Typography variant="body1">
                  {formatDate(analytics.expiry)}
                </Typography>
                <Chip
                  label={analytics.isExpired ? 'Expired' : 'Active'}
                  color={analytics.isExpired ? 'error' : 'success'}
                  size="small"
                />
              </Box>
            </Box>
          </Grid>
        </Grid>
      </Paper>

      {/* Statistics Overview */}
      <Grid container spacing={4} sx={{ mb: 4 }}>
        <Grid item xs={12} md={3}>
          <Card elevation={3}>
            <CardContent sx={{ textAlign: 'center' }}>
              <TrendingUp sx={{ fontSize: 40, color: 'primary.main', mb: 1 }} />
              <Typography variant="h3" color="primary">
                {analytics.totalClicks}
              </Typography>
              <Typography variant="body2" color="textSecondary">
                Total Clicks
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        
        <Grid item xs={12} md={3}>
          <Card elevation={3}>
            <CardContent sx={{ textAlign: 'center' }}>
              <Timeline sx={{ fontSize: 40, color: 'secondary.main', mb: 1 }} />
              <Typography variant="h3" color="secondary">
                {Object.keys(analytics.clicksByDate || {}).length}
              </Typography>
              <Typography variant="body2" color="textSecondary">
                Active Days
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        
        <Grid item xs={12} md={3}>
          <Card elevation={3}>
            <CardContent sx={{ textAlign: 'center' }}>
              <Language sx={{ fontSize: 40, color: 'success.main', mb: 1 }} />
              <Typography variant="h3" color="success.main">
                {Object.keys(analytics.clicksBySource || {}).length}
              </Typography>
              <Typography variant="body2" color="textSecondary">
                Traffic Sources
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        
        <Grid item xs={12} md={3}>
          <Card elevation={3}>
            <CardContent sx={{ textAlign: 'center' }}>
              <AccessTime sx={{ fontSize: 40, color: 'warning.main', mb: 1 }} />
              <Typography variant="h3" color="warning.main">
                {analytics.recentClicks?.length || 0}
              </Typography>
              <Typography variant="body2" color="textSecondary">
                Recent Clicks
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Clicks by Date */}
      {Object.keys(analytics.clicksByDate || {}).length > 0 && (
        <Paper elevation={3} sx={{ p: 3, mb: 4 }}>
          <Typography variant="h5" gutterBottom>
            Clicks by Date
          </Typography>
          <TableContainer>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>Date</TableCell>
                  <TableCell align="right">Clicks</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {Object.entries(analytics.clicksByDate)
                  .sort(([a], [b]) => new Date(b) - new Date(a))
                  .map(([date, clicks]) => (
                    <TableRow key={date}>
                      <TableCell>{new Date(date).toLocaleDateString()}</TableCell>
                      <TableCell align="right">
                        <Chip label={clicks} color="primary" size="small" />
                      </TableCell>
                    </TableRow>
                  ))}
              </TableBody>
            </Table>
          </TableContainer>
        </Paper>
      )}

      {/* Clicks by Source */}
      {Object.keys(analytics.clicksBySource || {}).length > 0 && (
        <Paper elevation={3} sx={{ p: 3, mb: 4 }}>
          <Typography variant="h5" gutterBottom>
            Traffic Sources
          </Typography>
          <TableContainer>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>Source</TableCell>
                  <TableCell align="right">Clicks</TableCell>
                  <TableCell align="right">Percentage</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {Object.entries(analytics.clicksBySource)
                  .sort(([, a], [, b]) => b - a)
                  .map(([source, clicks]) => (
                    <TableRow key={source}>
                      <TableCell sx={{ textTransform: 'capitalize' }}>{source}</TableCell>
                      <TableCell align="right">
                        <Chip label={clicks} color="secondary" size="small" />
                      </TableCell>
                      <TableCell align="right">
                        {((clicks / analytics.totalClicks) * 100).toFixed(1)}%
                      </TableCell>
                    </TableRow>
                  ))}
              </TableBody>
            </Table>
          </TableContainer>
        </Paper>
      )}

      {/* Recent Clicks */}
      {analytics.recentClicks && analytics.recentClicks.length > 0 && (
        <Paper elevation={3} sx={{ p: 3, mb: 4 }}>
          <Typography variant="h5" gutterBottom>
            Recent Clicks (Last 10)
          </Typography>
          <TableContainer>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>Timestamp</TableCell>
                  <TableCell>Source</TableCell>
                  <TableCell>Location</TableCell>
                  <TableCell>User Agent</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {analytics.recentClicks.map((click, index) => (
                  <TableRow key={index}>
                    <TableCell>{formatDate(click.timestamp)}</TableCell>
                    <TableCell>
                      <Chip 
                        label={click.source} 
                        size="small" 
                        variant="outlined"
                        sx={{ textTransform: 'capitalize' }}
                      />
                    </TableCell>
                    <TableCell>{click.location}</TableCell>
                    <TableCell sx={{ maxWidth: 200, overflow: 'hidden', textOverflow: 'ellipsis' }}>
                      {click.userAgent || 'Unknown'}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </Paper>
      )}

      {analytics.totalClicks === 0 && (
        <Paper elevation={3} sx={{ p: 4, textAlign: 'center' }}>
          <Typography variant="h6" color="textSecondary">
            No clicks recorded yet
          </Typography>
          <Typography variant="body2" color="textSecondary" sx={{ mt: 1 }}>
            Share your short URL to start tracking clicks!
          </Typography>
        </Paper>
      )}

      <Box sx={{ mt: 4, textAlign: 'center' }}>
        <Button 
          variant="contained" 
          onClick={() => window.history.back()}
          sx={{ mr: 2 }}
        >
          Go Back
        </Button>
        <Button 
          variant="outlined" 
          onClick={fetchAnalytics}
        >
          Refresh Data
        </Button>
      </Box>
    </Container>
  );
};

export default UrlAnalytics;
