import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './AdminLogin.css';

function AdminLogin() {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    identifier: '',
    password: ''
  });
  const [error, setError] = useState('');

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    setError('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Sample credentials validation
    if (formData.identifier === 'admin@jn.edu' && formData.password === 'Admin@123') {
      navigate('/admin');
    } else {
      setError('Invalid credentials. Please try again.');
    }
  };

  const handleBack = () => {
    navigate('/');
  };

  return (
    <div className="App">
      {/* Header removed — global `Header` is rendered by `App` already */}
      <div className="admin-login-container">
        <div className="admin-login-card">
          <h2>Admin Login</h2>
          <p>Use sample credentials: <strong>admin@jn.edu</strong> / <strong>Admin@123</strong></p>
          
          <form className="admin-login-form" onSubmit={handleSubmit}>
            <label>Admin Email</label>
            <input
              placeholder="admin@jn.edu"
              value={formData.identifier}
              name="identifier"
              onChange={handleInputChange}
              required
            />

            <label>Password</label>
            <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
              <input
                placeholder="Password"
                type={showPassword ? 'text' : 'password'}
                value={formData.password}
                name="password"
                onChange={handleInputChange}
                style={{ flex: '1 1 0%' }}
                required
              />
              <button
                type="button"
                className="password-toggle"
                onClick={() => setShowPassword(!showPassword)}
                style={{ padding: '6px 10px' }}
              >
                {showPassword ? 'Hide' : 'Show'}
              </button>
            </div>

            {error && <div className="error">{error}</div>}

            <div className="actions">
              <button type="submit">Login</button>
              <button type="button" onClick={handleBack}>Back</button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default AdminLogin;
