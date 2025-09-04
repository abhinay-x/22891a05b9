import React, { useState, useEffect } from 'react';
import {
  Container,
  Paper,
  TextField,
  Button,
  Typography,
  Box,
  Alert,
  Card,
  CardContent,
  Grid,
  Chip,
  IconButton,
  Tooltip,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  CircularProgress
} from '@mui/material';
import {
  ContentCopy,
  Launch,
  Analytics,
  Delete,
  Refresh
} from '@mui/icons-material';
import { Log } from '../utils/loggingMiddleware';
import { getErrorMessage } from '../utils/errorHandler';

const UrlShortener = () => {
  const [formData, setFormData] = useState({
    url: '',
    validity: 30,
    shortcode: ''
  });
  const [loading, setLoading] = useState(false);
  const [urls, setUrls] = useState([]);
  const [loadingUrls, setLoadingUrls] = useState(true);
  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    fetchUrls();
  }, []);

  const fetchUrls = async () => {
    try {
      await Log('frontend', 'info', 'api', 'Fetching all URLs');
      
      const response = await fetch('/api/shorturls');
      const data = await response.json();

      if (response.ok) {
        setUrls(data.urls || []);
        await Log('frontend', 'info', 'api', `Fetched ${data.urls?.length || 0} URLs`);
      } else {
        await Log('frontend', 'error', 'api', `Failed to fetch URLs: ${data.error}`);
        setError(data.error || 'Failed to fetch URLs');
      }
    } catch (error) {
      const errorMessage = getErrorMessage(error);
      await Log('frontend', 'error', 'api', `URL fetch error: ${errorMessage}`);
      setError('Network error while fetching URLs');
    } finally {
      setLoadingUrls(false);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess('');

    try {
      await Log('frontend', 'info', 'api', `URL shortening request: ${formData.url}`);

      const response = await fetch('/api/shorturls', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok) {
        await Log('frontend', 'info', 'api', `URL shortened successfully: ${data.shortcode}`);
        setSuccess(`URL shortened successfully! Short link: ${data.shortLink}`);
        setFormData({ url: '', validity: 30, shortcode: '' });
        await fetchUrls(); // Refresh the list
      } else {
        await Log('frontend', 'error', 'api', `URL shortening failed: ${data.error}`);
        setError(data.error || 'Failed to shorten URL');
      }
    } catch (error) {
      const errorMessage = getErrorMessage(error);
      await Log('frontend', 'error', 'api', `URL shortening error: ${errorMessage}`);
      setError('Network error while shortening URL');
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = async (text) => {
    try {
      await navigator.clipboard.writeText(text);
      await Log('frontend', 'info', 'api', 'Short link copied to clipboard');
      setSuccess('Link copied to clipboard!');
      setTimeout(() => setSuccess(''), 3000);
    } catch (error) {
      const errorMessage = getErrorMessage(error);
      await Log('frontend', 'error', 'api', `Clipboard copy failed: ${errorMessage}`);
      setError('Failed to copy to clipboard');
    }
  };

  const deleteUrl = async (shortcode) => {
    try {
      await Log('frontend', 'info', 'api', `Deleting URL: ${shortcode}`);
      
      const response = await fetch(`/api/shorturls/${shortcode}`, {
        method: 'DELETE',
      });

      const data = await response.json();

      if (response.ok) {
        await Log('frontend', 'info', 'api', `URL deleted successfully: ${shortcode}`);
        setSuccess('URL deleted successfully!');
        await fetchUrls();
      } else {
        await Log('frontend', 'error', 'api', `URL deletion failed: ${data.error}`);
        setError(data.error || 'Failed to delete URL');
      }
    } catch (error) {
      const errorMessage = getErrorMessage(error);
      await Log('frontend', 'error', 'api', `URL deletion error: ${errorMessage}`);
      setError('Network error while deleting URL');
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleString();
  };

  const isExpired = (expiryString) => {
    return new Date(expiryString) < new Date();
  };

  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      <Typography variant="h3" component="h1" gutterBottom align="center">
        URL Shortener Microservice
      </Typography>
      
      <Typography variant="h6" color="textSecondary" align="center" sx={{ mb: 4 }}>
        Campus Hiring Evaluation - HTTP URL Shortener with Logging Middleware
      </Typography>

      {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
      {success && <Alert severity="success" sx={{ mb: 2 }}>{success}</Alert>}

      <Grid container spacing={4}>
        {/* URL Shortening Form */}
        <Grid item xs={12} md={6}>
          <Paper elevation={3} sx={{ p: 3 }}>
            <Typography variant="h5" gutterBottom>
              Shorten URL
            </Typography>
            
            <Box component="form" onSubmit={handleSubmit}>
              <TextField
                fullWidth
                label="URL to shorten"
                name="url"
                value={formData.url}
                onChange={handleChange}
                required
                placeholder="https://example.com/very-long-url"
                sx={{ mb: 2 }}
                disabled={loading}
              />

              <TextField
                fullWidth
                label="Validity (minutes)"
                name="validity"
                type="number"
                value={formData.validity}
                onChange={handleChange}
                inputProps={{ min: 1, max: 525600 }}
                sx={{ mb: 2 }}
                disabled={loading}
                helperText="Default: 30 minutes, Max: 525600 minutes (1 year)"
              />

              <TextField
                fullWidth
                label="Custom Shortcode (optional)"
                name="shortcode"
                value={formData.shortcode}
                onChange={handleChange}
                placeholder="mycode123"
                sx={{ mb: 3 }}
                disabled={loading}
                helperText="4-10 alphanumeric characters. Leave empty for auto-generation."
              />

              <Button
                type="submit"
                variant="contained"
                fullWidth
                size="large"
                disabled={loading}
                sx={{ mb: 2 }}
              >
                {loading ? <CircularProgress size={24} /> : 'Shorten URL'}
              </Button>
            </Box>
          </Paper>
        </Grid>

        {/* Statistics */}
        <Grid item xs={12} md={6}>
          <Paper elevation={3} sx={{ p: 3 }}>
            <Typography variant="h5" gutterBottom>
              Statistics
            </Typography>
            
            <Grid container spacing={2}>
              <Grid item xs={6}>
                <Card>
                  <CardContent sx={{ textAlign: 'center' }}>
                    <Typography variant="h4" color="primary">
                      {urls.length}
                    </Typography>
                    <Typography variant="body2" color="textSecondary">
                      Total URLs
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
              
              <Grid item xs={6}>
                <Card>
                  <CardContent sx={{ textAlign: 'center' }}>
                    <Typography variant="h4" color="secondary">
                      {urls.reduce((total, url) => total + url.totalClicks, 0)}
                    </Typography>
                    <Typography variant="body2" color="textSecondary">
                      Total Clicks
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
            </Grid>

            <Box sx={{ mt: 2 }}>
              <Button
                variant="outlined"
                startIcon={<Refresh />}
                onClick={fetchUrls}
                disabled={loadingUrls}
                fullWidth
              >
                Refresh Data
              </Button>
            </Box>
          </Paper>
        </Grid>
      </Grid>

      {/* URLs Table */}
      <Paper elevation={3} sx={{ mt: 4, p: 3 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
          <Typography variant="h5">
            Recent URLs ({urls.length})
          </Typography>
        </Box>

        {loadingUrls ? (
          <Box sx={{ display: 'flex', justifyContent: 'center', p: 4 }}>
            <CircularProgress />
          </Box>
        ) : urls.length === 0 ? (
          <Typography variant="body1" color="textSecondary" align="center" sx={{ p: 4 }}>
            No URLs found. Create your first short URL above!
          </Typography>
        ) : (
          <TableContainer>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>Original URL</TableCell>
                  <TableCell>Short Link</TableCell>
                  <TableCell>Clicks</TableCell>
                  <TableCell>Created</TableCell>
                  <TableCell>Expires</TableCell>
                  <TableCell>Status</TableCell>
                  <TableCell>Actions</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {urls.slice(0, 5).map((url) => (
                  <TableRow key={url.shortcode}>
                    <TableCell>
                      <Typography variant="body2" sx={{ maxWidth: 200, overflow: 'hidden', textOverflow: 'ellipsis' }}>
                        {url.originalUrl}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <Typography variant="body2" color="primary">
                          {url.shortLink}
                        </Typography>
                        <Tooltip title="Copy to clipboard">
                          <IconButton
                            size="small"
                            onClick={() => copyToClipboard(url.shortLink)}
                          >
                            <ContentCopy fontSize="small" />
                          </IconButton>
                        </Tooltip>
                        <Tooltip title="Open in new tab">
                          <IconButton
                            size="small"
                            onClick={() => window.open(url.shortLink, '_blank')}
                          >
                            <Launch fontSize="small" />
                          </IconButton>
                        </Tooltip>
                      </Box>
                    </TableCell>
                    <TableCell>{url.totalClicks}</TableCell>
                    <TableCell>{formatDate(url.createdAt)}</TableCell>
                    <TableCell>{formatDate(url.expiry)}</TableCell>
                    <TableCell>
                      <Chip
                        label={isExpired(url.expiry) ? 'Expired' : 'Active'}
                        color={isExpired(url.expiry) ? 'error' : 'success'}
                        size="small"
                      />
                    </TableCell>
                    <TableCell>
                      <Box sx={{ display: 'flex', gap: 1 }}>
                        <Tooltip title="View Analytics">
                          <IconButton
                            size="small"
                            onClick={() => window.open(`/url-analytics?shortcode=${url.shortcode}`, '_blank')}
                          >
                            <Analytics fontSize="small" />
                          </IconButton>
                        </Tooltip>
                        <Tooltip title="Delete URL">
                          <IconButton
                            size="small"
                            color="error"
                            onClick={() => deleteUrl(url.shortcode)}
                          >
                            <Delete fontSize="small" />
                          </IconButton>
                        </Tooltip>
                      </Box>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        )}
      </Paper>
    </Container>
  );
};

export default UrlShortener;
