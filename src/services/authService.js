/**
 * Authentication Service
 * Handles user registration, login, logout, and session management
 * Uses localStorage for persistent authentication state
 */

const USERS_STORAGE_KEY = 'bookingAppUsers';
const CURRENT_USER_KEY = 'bookingAppCurrentUser';

/**
 * Get all registered users from localStorage
 * @returns {Array} Array of user objects
 */
const getAllUsers = () => {
  try {
    const users = localStorage.getItem(USERS_STORAGE_KEY);
    return users ? JSON.parse(users) : [];
  } catch (error) {
    console.error('Error reading users from localStorage:', error);
    return [];
  }
};

/**
 * Save users array to localStorage
 * @param {Array} users - Array of user objects
 */
const saveUsers = (users) => {
  try {
    localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(users));
  } catch (error) {
    console.error('Error saving users to localStorage:', error);
  }
};

/**
 * Register a new user
 * @param {Object} userData - User registration data (name, email, password)
 * @returns {Object} Result object with success status and message
 */
export const register = (userData) => {
  try {
    const { name, email, password } = userData;
    
    // Validation
    if (!name || !email || !password) {
      return {
        success: false,
        message: 'All fields are required.',
      };
    }
    
    if (!isValidEmail(email)) {
      return {
        success: false,
        message: 'Please enter a valid email address.',
      };
    }
    
    if (password.length < 6) {
      return {
        success: false,
        message: 'Password must be at least 6 characters long.',
      };
    }
    
    const users = getAllUsers();
    
    // Check if email already exists
    const existingUser = users.find(user => user.email.toLowerCase() === email.toLowerCase());
    if (existingUser) {
      return {
        success: false,
        message: 'An account with this email already exists.',
      };
    }
    
    // Create new user
    const newUser = {
      id: Date.now().toString() + Math.random().toString(36).substr(2, 9),
      name: name.trim(),
      email: email.toLowerCase().trim(),
      password: password, // In production, this should be hashed
      createdAt: new Date().toISOString(),
    };
    
    users.push(newUser);
    saveUsers(users);
    
    return {
      success: true,
      message: 'Registration successful! Please log in.',
    };
  } catch (error) {
    console.error('Error during registration:', error);
    return {
      success: false,
      message: 'Registration failed. Please try again.',
    };
  }
};

/**
 * Log in a user
 * @param {Object} credentials - Login credentials (email, password)
 * @returns {Object} Result object with success status, message, and user data
 */
export const login = (credentials) => {
  try {
    const { email, password } = credentials;
    
    if (!email || !password) {
      return {
        success: false,
        message: 'Email and password are required.',
      };
    }
    
    const users = getAllUsers();
    const user = users.find(
      u => u.email.toLowerCase() === email.toLowerCase() && u.password === password
    );
    
    if (!user) {
      return {
        success: false,
        message: 'Invalid email or password.',
      };
    }
    
    // Store current user (without password)
    const userSession = {
      id: user.id,
      name: user.name,
      email: user.email,
      loginTime: new Date().toISOString(),
    };
    
    localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(userSession));
    
    return {
      success: true,
      message: 'Login successful!',
      user: userSession,
    };
  } catch (error) {
    console.error('Error during login:', error);
    return {
      success: false,
      message: 'Login failed. Please try again.',
    };
  }
};

/**
 * Log out the current user
 * @returns {Object} Result object with success status
 */
export const logout = () => {
  try {
    localStorage.removeItem(CURRENT_USER_KEY);
    return {
      success: true,
      message: 'Logged out successfully.',
    };
  } catch (error) {
    console.error('Error during logout:', error);
    return {
      success: false,
      message: 'Logout failed.',
    };
  }
};

/**
 * Get the currently logged-in user
 * @returns {Object|null} Current user object or null if not logged in
 */
export const getCurrentUser = () => {
  try {
    const user = localStorage.getItem(CURRENT_USER_KEY);
    return user ? JSON.parse(user) : null;
  } catch (error) {
    console.error('Error getting current user:', error);
    return null;
  }
};

/**
 * Check if a user is currently logged in
 * @returns {boolean} True if user is logged in
 */
export const isAuthenticated = () => {
  return getCurrentUser() !== null;
};

/**
 * Validate email format
 * @param {string} email - Email address to validate
 * @returns {boolean} True if email is valid
 */
const isValidEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

/**
 * Update user profile
 * @param {Object} updates - Fields to update (name, email)
 * @returns {Object} Result object with success status and message
 */
export const updateProfile = (updates) => {
  try {
    const currentUser = getCurrentUser();
    if (!currentUser) {
      return {
        success: false,
        message: 'You must be logged in to update your profile.',
      };
    }
    
    const users = getAllUsers();
    const userIndex = users.findIndex(u => u.id === currentUser.id);
    
    if (userIndex === -1) {
      return {
        success: false,
        message: 'User not found.',
      };
    }
    
    // Update user data
    if (updates.name) {
      users[userIndex].name = updates.name.trim();
    }
    
    if (updates.email) {
      if (!isValidEmail(updates.email)) {
        return {
          success: false,
          message: 'Please enter a valid email address.',
        };
      }
      
      // Check if new email already exists
      const emailExists = users.some(
        u => u.id !== currentUser.id && u.email.toLowerCase() === updates.email.toLowerCase()
      );
      
      if (emailExists) {
        return {
          success: false,
          message: 'This email is already in use.',
        };
      }
      
      users[userIndex].email = updates.email.toLowerCase().trim();
    }
    
    saveUsers(users);
    
    // Update current user session
    const updatedSession = {
      id: users[userIndex].id,
      name: users[userIndex].name,
      email: users[userIndex].email,
      loginTime: currentUser.loginTime,
    };
    
    localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(updatedSession));
    
    return {
      success: true,
      message: 'Profile updated successfully!',
      user: updatedSession,
    };
  } catch (error) {
    console.error('Error updating profile:', error);
    return {
      success: false,
      message: 'Failed to update profile.',
    };
  }
};
