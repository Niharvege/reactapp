import React, { createContext, useContext, useState, useEffect } from 'react';
import { 
  login as authLogin, 
  logout as authLogout, 
  register as authRegister,
  getCurrentUser,
  isAuthenticated as checkAuth
} from '../services/authService';

/**
 * Authentication Context
 * Provides authentication state and methods throughout the application
 */
const AuthContext = createContext(null);

/**
 * Custom hook to use the AuthContext
 * @returns {Object} Authentication context value
 */
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

/**
 * AuthProvider Component
 * Wraps the application and provides authentication state
 */
export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Check for existing user session on mount
  useEffect(() => {
    const currentUser = getCurrentUser();
    if (currentUser) {
      setUser(currentUser);
    }
    setLoading(false);
  }, []);

  /**
   * Login function
   * @param {Object} credentials - Email and password
   * @returns {Object} Result with success status and message
   */
  const login = async (credentials) => {
    const result = authLogin(credentials);
    if (result.success) {
      setUser(result.user);
    }
    return result;
  };

  /**
   * Register function
   * @param {Object} userData - Registration data
   * @returns {Object} Result with success status and message
   */
  const register = async (userData) => {
    return authRegister(userData);
  };

  /**
   * Logout function
   */
  const logout = () => {
    const result = authLogout();
    if (result.success) {
      setUser(null);
    }
    return result;
  };

  /**
   * Check if user is authenticated
   * @returns {boolean} Authentication status
   */
  const isAuthenticated = () => {
    return checkAuth();
  };

  const value = {
    user,
    login,
    logout,
    register,
    isAuthenticated,
    loading,
  };

  if (loading) {
    return (
      <div className="loading-container">
        <div className="loading-spinner"></div>
        <p>Loading...</p>
      </div>
    );
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
