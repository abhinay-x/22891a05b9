import React, { useState, useEffect } from 'react';
import { Log } from '../utils/loggingMiddleware';

const DataManager = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [formData, setFormData] = useState({
    title: '',
    content: ''
  });
  const [editingId, setEditingId] = useState(null);
  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      await Log('frontend', 'info', 'api', 'Fetching data items');
      
      const token = localStorage.getItem('token');
      const response = await fetch('/api/data', {
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      });

      if (response.ok) {
        const result = await response.json();
        setData(result.data || []);
        await Log('frontend', 'info', 'api', `Fetched ${result.data?.length || 0} data items`);
      } else {
        const errorData = await response.json();
        await Log('frontend', 'error', 'api', `Failed to fetch data: ${errorData.error}`);
        setError(errorData.error || 'Failed to fetch data');
      }
    } catch (error) {
      const errorMessage = error.message || 'Unknown error occurred';
      await Log('frontend', 'error', 'api', `Data fetch error: ${errorMessage}`);
      setError('Failed to fetch data');
    } finally {
      setLoading(false);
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

    try {
      const token = localStorage.getItem('token');
      const url = editingId ? `/api/data/${editingId}` : '/api/data';
      const method = editingId ? 'PUT' : 'POST';

      await Log('frontend', 'info', 'api', `${editingId ? 'Updating' : 'Creating'} data item`);

      const response = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify(formData),
      });

      const result = await response.json();

      if (response.ok) {
        await Log('frontend', 'info', 'api', `Data item ${editingId ? 'updated' : 'created'} successfully`);
        await fetchData();
        setFormData({ title: '', content: '' });
        setEditingId(null);
        setShowForm(false);
      } else {
        await Log('frontend', 'error', 'api', `Failed to ${editingId ? 'update' : 'create'} data: ${result.error}`);
        setError(result.error || `Failed to ${editingId ? 'update' : 'create'} data`);
      }
    } catch (error) {
      const errorMessage = error.message || 'Unknown error occurred';
      await Log('frontend', 'error', 'api', `Data ${editingId ? 'update' : 'create'} error: ${errorMessage}`);
      setError('Failed to save data');
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = async (item) => {
    await Log('frontend', 'info', 'api', `Editing data item: ${item.id}`);
    setFormData({
      title: item.title,
      content: item.content
    });
    setEditingId(item.id);
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this item?')) {
      return;
    }

    setLoading(true);
    setError('');

    try {
      await Log('frontend', 'info', 'api', `Deleting data item: ${id}`);
      
      const token = localStorage.getItem('token');
      const response = await fetch(`/api/data/${id}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      });

      const result = await response.json();

      if (response.ok) {
        await Log('frontend', 'info', 'api', `Data item deleted successfully: ${id}`);
        await fetchData();
      } else {
        await Log('frontend', 'error', 'api', `Failed to delete data: ${result.error}`);
        setError(result.error || 'Failed to delete data');
      }
    } catch (error) {
      const errorMessage = error.message || 'Unknown error occurred';
      await Log('frontend', 'error', 'api', `Data deletion error: ${errorMessage}`);
      setError('Failed to delete data');
    } finally {
      setLoading(false);
    }
  };

  const cancelEdit = async () => {
    await Log('frontend', 'info', 'api', 'Cancelled data editing');
    setFormData({ title: '', content: '' });
    setEditingId(null);
    setShowForm(false);
    setError('');
  };

  if (loading && data.length === 0) {
    return <div className="loading">Loading data...</div>;
  }

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h2>Data Manager</h2>
        <button 
          className="btn btn-success" 
          onClick={() => setShowForm(!showForm)}
          disabled={loading}
        >
          {showForm ? 'Cancel' : 'Add New Item'}
        </button>
      </div>

      {error && <div className="alert alert-error">{error}</div>}

      {showForm && (
        <div className="card">
          <h3>{editingId ? 'Edit Item' : 'Add New Item'}</h3>
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="title">Title:</label>
              <input
                type="text"
                id="title"
                name="title"
                value={formData.title}
                onChange={handleChange}
                required
                disabled={loading}
              />
            </div>

            <div className="form-group">
              <label htmlFor="content">Content:</label>
              <textarea
                id="content"
                name="content"
                value={formData.content}
                onChange={handleChange}
                required
                disabled={loading}
                rows="4"
              />
            </div>

            <div style={{ display: 'flex', gap: '1rem' }}>
              <button type="submit" className="btn" disabled={loading}>
                {loading ? 'Saving...' : (editingId ? 'Update' : 'Create')}
              </button>
              <button type="button" className="btn btn-danger" onClick={cancelEdit} disabled={loading}>
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="card">
        <h3>Data Items ({data.length})</h3>
        {data.length === 0 ? (
          <p>No data items found. Create your first item using the "Add New Item" button.</p>
        ) : (
          <div className="data-table-container" style={{ overflowX: 'auto' }}>
            <table className="data-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Title</th>
                  <th>Content</th>
                  <th>Created At</th>
                  <th>Created By</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {data.map((item) => (
                  <tr key={item.id}>
                    <td>{item.id}</td>
                    <td>{item.title}</td>
                    <td style={{ maxWidth: '200px', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                      {item.content}
                    </td>
                    <td>{new Date(item.createdAt).toLocaleDateString()}</td>
                    <td>{item.createdBy || 'System'}</td>
                    <td>
                      <div style={{ display: 'flex', gap: '0.5rem' }}>
                        <button 
                          className="btn" 
                          style={{ padding: '0.25rem 0.5rem', fontSize: '0.8rem' }}
                          onClick={() => handleEdit(item)}
                          disabled={loading}
                        >
                          Edit
                        </button>
                        <button 
                          className="btn btn-danger" 
                          style={{ padding: '0.25rem 0.5rem', fontSize: '0.8rem' }}
                          onClick={() => handleDelete(item.id)}
                          disabled={loading}
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default DataManager;
