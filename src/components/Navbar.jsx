import React from 'react';
import { useAuth } from '../context/AuthContext';

/**
 * Navbar Component
 * Displays the application header/navigation bar with authentication controls
 */
const Navbar = ({ onNavigate, currentPage }) => {
  const { user, logout, isAuthenticated } = useAuth();

  const handleLogout = () => {
    logout();
    onNavigate('auth');
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <div className="navbar-left">
          <h1 
            className="navbar-logo" 
            onClick={() => onNavigate('home')}
            style={{ cursor: 'pointer' }}
          >
            <span className="logo-icon">📅</span>
            Booking Appointments
          </h1>
          <p className="navbar-tagline">Schedule your appointment easily</p>
        </div>
        
        <div className="navbar-right">
          {isAuthenticated() ? (
            <div className="navbar-user-section">
              <span className="navbar-user-greeting">
                <span className="user-icon">👤</span>
                {user?.name}
              </span>
              <button 
                className="navbar-logout-btn" 
                onClick={handleLogout}
                title="Logout"
              >
                Logout
              </button>
            </div>
          ) : (
            <button 
              className="navbar-login-btn" 
              onClick={() => onNavigate('auth')}
            >
              Login / Register
            </button>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
