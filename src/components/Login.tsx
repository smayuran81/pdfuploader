import React, { useState } from 'react';
import MenuContainer from './MenuContainer';

function Login() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [error, setError] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (username === 'admin' && password === 'password') {
      setIsLoggedIn(true);
      setError('');
    } else {
      setError('Invalid username or password');
    }
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setUsername('');
    setPassword('');
  };

  if (isLoggedIn) {
    return (
      <div style={{ minHeight: '100vh', margin: 0, padding: 0, width: '100%' }}>
        <MenuContainer />
        <div style={{ 
          padding: '8px 16px', 
          backgroundColor: '#ffffff', 
          borderBottom: '1px solid #dee2e6',
          display: 'flex', 
          justifyContent: 'space-between', 
          alignItems: 'center',
          fontSize: '14px'
        }}>
          <span>Welcome, {username}!</span>
          <button 
            onClick={handleLogout}
            style={{
              padding: '4px 12px',
              fontSize: '12px',
              border: '1px solid #ccc',
              borderRadius: '3px',
              backgroundColor: '#f8f9fa',
              cursor: 'pointer'
            }}
          >
            Logout
          </button>
        </div>
        <div style={{ padding: '20px' }}>
          <h2>Dashboard</h2>
          <p>You are now logged in!</p>
        </div>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: '300px', margin: '50px auto', padding: '20px' }}>
      <h2>Login</h2>
      <form onSubmit={handleLogin}>
        <div style={{ marginBottom: '10px' }}>
          <input
            type="text"
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            style={{ width: '100%', padding: '8px' }}
          />
        </div>
        <div style={{ marginBottom: '10px' }}>
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            style={{ width: '100%', padding: '8px' }}
          />
        </div>
        <button type="submit" style={{ width: '100%', padding: '10px' }}>
          Login
        </button>
        {error && <p style={{ color: 'red', marginTop: '10px' }}>{error}</p>}
      </form>
      <p style={{ fontSize: '12px', marginTop: '20px', color: '#666' }}>
        Use: admin / password
      </p>
    </div>
  );
}

export default Login;