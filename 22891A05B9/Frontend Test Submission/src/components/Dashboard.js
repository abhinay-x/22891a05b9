import React, { useState, useEffect } from 'react';
import { Log } from '../utils/loggingMiddleware';

const Dashboard = ({ user }) => {
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalData: 0,
    recentLogs: []
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        await Log('frontend', 'info', 'api', 'Loading dashboard data');
        
        const token = localStorage.getItem('token');
        
        // Fetch user data
        const usersResponse = await fetch('/api/users', {
          headers: {
            'Authorization': `Bearer ${token}`,
          },
        });

        // Fetch sample data
        const dataResponse = await fetch('/api/data', {
          headers: {
            'Authorization': `Bearer ${token}`,
          },
        });

        let totalUsers = 0;
        let totalData = 0;

        if (usersResponse.ok) {
          const usersData = await usersResponse.json();
          totalUsers = usersData.count || 0;
        }

        if (dataResponse.ok) {
          const dataData = await dataResponse.json();
          totalData = dataData.count || 0;
        }

        setStats({
          totalUsers,
          totalData,
          recentLogs: [
            { level: 'info', message: 'Dashboard loaded successfully', timestamp: new Date().toISOString() },
            { level: 'info', message: `User ${user.username} accessed dashboard`, timestamp: new Date().toISOString() }
          ]
        });

        await Log('frontend', 'info', 'api', 'Dashboard data loaded successfully');
      } catch (error) {
        const errorMessage = error.message || 'Unknown error occurred';
        await Log('frontend', 'error', 'api', `Dashboard data fetch error: ${errorMessage}`);
        setError('Failed to load dashboard data');
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, [user]);

  if (loading) {
    return <div className="loading">Loading dashboard...</div>;
  }

  return (
    <div>
      <h2>Welcome, {user.username}!</h2>
      
      {error && <div className="alert alert-error">{error}</div>}
      
      <div className="grid">
        <div className="card">
          <h3>User Profile</h3>
          <p><strong>Username:</strong> {user.username}</p>
          <p><strong>Email:</strong> {user.email}</p>
          <p><strong>Role:</strong> {user.role}</p>
          <p><strong>Last Login:</strong> {user.lastLogin ? new Date(user.lastLogin).toLocaleString() : 'N/A'}</p>
        </div>

        <div className="card">
          <h3>System Statistics</h3>
          <p><strong>Total Users:</strong> {stats.totalUsers}</p>
          <p><strong>Total Data Items:</strong> {stats.totalData}</p>
          <p><strong>Your Role:</strong> {user.role}</p>
        </div>

        <div className="card">
          <h3>Recent Activity</h3>
          {stats.recentLogs.map((log, index) => (
            <div key={index} className="log-entry">
              <span className={`log-level ${log.level}`}>{log.level}</span>
              <span>{log.message}</span>
              <small style={{ display: 'block', marginTop: '0.5rem', color: '#666' }}>
                {new Date(log.timestamp).toLocaleString()}
              </small>
            </div>
          ))}
        </div>

        <div className="card">
          <h3>Quick Actions</h3>
          <p>Use the navigation menu to:</p>
          <ul>
            <li>Test the logging middleware functionality</li>
            <li>Manage data items</li>
            <li>View system logs</li>
          </ul>
        </div>
      </div>

      <div className="card">
        <h3>Logging Middleware Information</h3>
        <div className="alert alert-info">
          <p><strong>Campus Hiring Evaluation System</strong></p>
          <p>This application demonstrates the integration of a custom logging middleware that captures events, warnings, errors, and debugging details for both frontend and backend operations.</p>
          <p>The middleware sends logs to the evaluation server at: <code>http://20.244.56.144/evaluation-service/logs</code></p>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
