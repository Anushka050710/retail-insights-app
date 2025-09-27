import React, { useState } from 'react';
import './LoginScreen.css';

const LoginScreen = ({ onLogin }) => {
  const [selectedRole, setSelectedRole] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const roles = [
    {
      id: 'retailer',
      name: 'Retailer',
      description: 'Manage your store\'s inventory and sales.'
    },
    {
      id: 'distributor',
      name: 'Distributor',
      description: 'Oversee product distribution and supply chain.'
    },
    {
      id: 'admin',
      name: 'Admin',
      description: 'Administer the platform and manage users.'
    }
  ];

  const handleRoleSelect = (roleId) => {
    setSelectedRole(roleId);
  };

  const handleSignIn = (e) => {
    e.preventDefault();
    if (selectedRole && email && password) {
      onLogin(selectedRole);
    }
  };

  const handleGoogleSignIn = () => {
    if (selectedRole) {
      onLogin(selectedRole);
    }
  };

  const handlePhoneOTP = () => {
    if (selectedRole) {
      onLogin(selectedRole);
    }
  };

  const handleSignUpClick = () => {
    console.log('Sign up clicked');
    // Handle sign up navigation here
    alert('Sign up functionality would be implemented here');
  };

  const handleTestLogin = () => {
    // Quick test login - bypass authentication
    onLogin('retailer');
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <div className="login-header">
          <div className="logo">
            <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
              <rect width="40" height="40" rx="8" fill="#2196F3"/>
              <rect x="12" y="12" width="16" height="2" fill="white"/>
              <rect x="12" y="18" width="12" height="2" fill="white"/>
              <rect x="12" y="24" width="8" height="2" fill="white"/>
            </svg>
          </div>
          <h1 className="welcome-title">Welcome Back</h1>
          <p className="welcome-subtitle">Please select your role to login.</p>
        </div>

        <div className="role-selection">
          {roles.map((role) => (
            <div
              key={role.id}
              className={`role-card ${selectedRole === role.id ? 'selected' : ''}`}
              onClick={() => handleRoleSelect(role.id)}
            >
              <h3>{role.name}</h3>
              <p>{role.description}</p>
            </div>
          ))}
        </div>

        {selectedRole && (
          <form className="login-form" onSubmit={handleSignIn}>
            <div className="input-group">
              <input
                type="email"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
            <div className="input-group">
              <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
            <button type="submit" className="sign-in-btn">
              Sign In
            </button>

            <div className="divider">
              <span>Or sign in with</span>
            </div>

            <div className="auth-buttons">
              <button type="button" className="auth-btn google-btn" onClick={handleGoogleSignIn}>
                <svg width="18" height="18" viewBox="0 0 18 18">
                  <path fill="#4285f4" d="M16.51 8.18c0-.62-.05-1.22-.15-1.8H9.18v3.4h4.11c-.18.96-.71 1.77-1.51 2.33v1.93h2.45c1.43-1.32 2.25-3.26 2.25-5.55z"/>
                  <path fill="#34a853" d="M9.18 16.36c2.04 0 3.75-.68 5-1.83l-2.45-1.93c-.68.46-1.55.73-2.55.73-1.96 0-3.62-1.32-4.22-3.1H2.46v1.99c1.24 2.47 3.79 4.14 6.72 4.14z"/>
                  <path fill="#fbbc04" d="M4.96 10.23c-.15-.46-.24-.95-.24-1.45s.09-.99.24-1.45V5.34H2.46A8.18 8.18 0 0 0 1.5 8.78c0 1.32.3 2.57.82 3.69l2.64-2.05z"/>
                  <path fill="#ea4335" d="M9.18 3.64c1.11 0 2.11.38 2.89 1.13l2.17-2.17C12.93 1.39 11.22.64 9.18.64c-2.93 0-5.48 1.67-6.72 4.14l2.5 1.95c.6-1.78 2.26-3.1 4.22-3.1z"/>
                </svg>
                Google
              </button>
              <button type="button" className="auth-btn phone-btn" onClick={handlePhoneOTP}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
                </svg>
                Phone OTP
              </button>
            </div>
          </form>
        )}

        <div className="signup-link">
          <span>Don't have an account?</span>
          <button className="signup-btn" onClick={handleSignUpClick}>
            Sign up
          </button>
        </div>

        {/* Test Login Button */}
        <div className="test-login-section">
          <button className="test-login-btn" onClick={handleTestLogin}>
            🚀 Quick Test Login
          </button>
          <p className="test-login-note">Skip authentication for testing purposes</p>
        </div>
      </div>
    </div>
  );
};

export default LoginScreen;