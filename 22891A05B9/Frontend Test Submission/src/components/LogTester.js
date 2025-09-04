import React, { useState } from 'react';
import { Log } from '../utils/loggingMiddleware';

const LogTester = () => {
  const [formData, setFormData] = useState({
    stack: 'frontend',
    level: 'info',
    package: 'api',
    message: ''
  });
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState([]);
  const [error, setError] = useState('');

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

    try {
      await Log('frontend', 'info', 'api', 'Testing log function with user input');
      
      const result = await Log(
        formData.stack,
        formData.level,
        formData.package,
        formData.message
      );

      const newResult = {
        id: Date.now(),
        timestamp: new Date().toISOString(),
        request: { ...formData },
        response: result,
        status: 'success'
      };

      setResults(prev => [newResult, ...prev]);
      
      // Clear message field
      setFormData(prev => ({ ...prev, message: '' }));
      
      await Log('frontend', 'info', 'api', 'Log test completed successfully');
    } catch (error) {
      await Log('frontend', 'error', 'api', `Log test failed: ${error.message}`);
      
      const newResult = {
        id: Date.now(),
        timestamp: new Date().toISOString(),
        request: { ...formData },
        response: error,
        status: 'error'
      };

      setResults(prev => [newResult, ...prev]);
      setError(`Test failed: ${error.message || 'Unknown error'}`);
    } finally {
      setLoading(false);
    }
  };

  const testBackendLog = async () => {
    setLoading(true);
    setError('');

    try {
      await Log('frontend', 'info', 'api', 'Testing backend log endpoint');
      
      const token = localStorage.getItem('token');
      const response = await fetch('/api/test-log', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify({
          level: 'info',
          package: 'handler',
          message: 'Backend log test from frontend'
        }),
      });

      const data = await response.json();

      const newResult = {
        id: Date.now(),
        timestamp: new Date().toISOString(),
        request: { 
          stack: 'backend', 
          level: 'info', 
          package: 'handler', 
          message: 'Backend log test from frontend' 
        },
        response: data,
        status: response.ok ? 'success' : 'error'
      };

      setResults(prev => [newResult, ...prev]);
      
      if (!response.ok) {
        setError(`Backend test failed: ${data.error || 'Unknown error'}`);
      }
      
      await Log('frontend', 'info', 'api', 'Backend log test completed');
    } catch (error) {
      const errorMessage = error.message || 'Unknown error occurred';
      await Log('frontend', 'error', 'api', `Backend test error: ${errorMessage}`);
      setError(`Backend test failed: ${errorMessage}`);
    } finally {
      setLoading(false);
    }
  };

  const clearResults = async () => {
    setResults([]);
    setError('');
    await Log('frontend', 'info', 'api', 'Log test results cleared');
  };

  return (
    <div>
      <h2>Logging Middleware Tester</h2>
      
      {error && <div className="alert alert-error">{error}</div>}
      
      <div className="grid">
        <div className="card">
          <h3>Test Log Function</h3>
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="stack">Stack:</label>
              <select
                id="stack"
                name="stack"
                value={formData.stack}
                onChange={handleChange}
                disabled={loading}
              >
                <option value="frontend">frontend</option>
                <option value="backend">backend</option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="level">Level:</label>
              <select
                id="level"
                name="level"
                value={formData.level}
                onChange={handleChange}
                disabled={loading}
              >
                <option value="debug">debug</option>
                <option value="info">info</option>
                <option value="warn">warn</option>
                <option value="error">error</option>
                <option value="fatal">fatal</option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="package">Package:</label>
              <select
                id="package"
                name="package"
                value={formData.package}
                onChange={handleChange}
                disabled={loading}
              >
                <option value="api">api</option>
                <option value="auth">auth</option>
                <option value="config">config</option>
                <option value="middleware">middleware</option>
                <option value="utils">utils</option>
                <option value="handler">handler</option>
                <option value="controller">controller</option>
                <option value="service">service</option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="message">Message:</label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                disabled={loading}
                rows="3"
                placeholder="Enter your log message here..."
              />
            </div>

            <button type="submit" className="btn" disabled={loading || !formData.message}>
              {loading ? 'Testing...' : 'Test Log'}
            </button>
          </form>
        </div>

        <div className="card">
          <h3>Quick Tests</h3>
          <p>Test different scenarios:</p>
          <button 
            className="btn" 
            onClick={testBackendLog} 
            disabled={loading}
            style={{ marginRight: '1rem', marginBottom: '0.5rem' }}
          >
            Test Backend Endpoint
          </button>
          <button 
            className="btn btn-danger" 
            onClick={clearResults} 
            disabled={loading}
          >
            Clear Results
          </button>
        </div>
      </div>

      {results.length > 0 && (
        <div className="card">
          <h3>Test Results ({results.length})</h3>
          <div style={{ maxHeight: '500px', overflowY: 'auto' }}>
            {results.map((result) => (
              <div key={result.id} className="log-entry" style={{ marginBottom: '1rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                  <span className={`log-level ${result.request.level}`}>
                    {result.request.level}
                  </span>
                  <span style={{ 
                    padding: '0.25rem 0.5rem', 
                    borderRadius: '3px', 
                    fontSize: '0.75rem',
                    backgroundColor: result.status === 'success' ? '#d4edda' : '#f8d7da',
                    color: result.status === 'success' ? '#155724' : '#721c24'
                  }}>
                    {result.status}
                  </span>
                </div>
                
                <div style={{ marginBottom: '0.5rem' }}>
                  <strong>Request:</strong> {result.request.stack}/{result.request.package}
                </div>
                
                <div style={{ marginBottom: '0.5rem' }}>
                  <strong>Message:</strong> {result.request.message}
                </div>
                
                <div style={{ marginBottom: '0.5rem' }}>
                  <strong>Response:</strong>
                  <pre style={{ 
                    background: '#f8f9fa', 
                    padding: '0.5rem', 
                    borderRadius: '3px', 
                    fontSize: '0.8rem',
                    overflow: 'auto',
                    marginTop: '0.25rem'
                  }}>
                    {JSON.stringify(result.response, null, 2)}
                  </pre>
                </div>
                
                <small style={{ color: '#666' }}>
                  {new Date(result.timestamp).toLocaleString()}
                </small>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default LogTester;
