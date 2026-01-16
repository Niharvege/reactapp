import React, { useState } from 'react';
import Login from '../components/Login';
import Register from '../components/Register';

/**
 * Auth Page Component
 * Displays login and registration forms
 */
const Auth = ({ onAuthSuccess }) => {
  const [showLogin, setShowLogin] = useState(true);
  const [successMessage, setSuccessMessage] = useState('');

  const handleSwitchToRegister = () => {
    setShowLogin(false);
    setSuccessMessage('');
  };

  const handleSwitchToLogin = () => {
    setShowLogin(true);
    setSuccessMessage('');
  };

  const handleRegisterSuccess = (message) => {
    setSuccessMessage(message);
  };

  return (
    <div className="auth-page">
      {successMessage && (
        <div className="auth-success-message">
          <span className="success-icon">✅</span>
          {successMessage}
        </div>
      )}
      
      {showLogin ? (
        <Login 
          onSwitchToRegister={handleSwitchToRegister}
          onLoginSuccess={onAuthSuccess}
        />
      ) : (
        <Register 
          onSwitchToLogin={handleSwitchToLogin}
          onRegisterSuccess={handleRegisterSuccess}
        />
      )}
    </div>
  );
};

export default Auth;
