import React from 'react';
import { useAuth } from '../context/AuthContext';

/**
 * ProtectedRoute Component
 * Wraps components that require authentication
 * Redirects to authentication page if user is not logged in
 */
const ProtectedRoute = ({ children, fallback }) => {
  const { isAuthenticated } = useAuth();

  if (!isAuthenticated()) {
    // Return fallback component if provided (e.g., Login/Register page)
    return fallback || (
      <div className="protected-route-message">
        <div className="protected-message-card">
          <span className="lock-icon">🔒</span>
          <h2>Authentication Required</h2>
          <p>Please log in to access this page.</p>
        </div>
      </div>
    );
  }

  // User is authenticated, render the protected content
  return children;
};

export default ProtectedRoute;
