/**
 * Booking Service
 * Handles all localStorage operations for booking appointments
 * Now includes user-specific booking management
 */

import { getCurrentUser } from './authService';

const STORAGE_KEY = 'bookingAppointments';

/**
 * Get all bookings from localStorage
 * @param {boolean} userOnly - If true, return only current user's bookings
 * @returns {Array} Array of booking objects
 */
export const getAllBookings = (userOnly = false) => {
  try {
    const bookings = localStorage.getItem(STORAGE_KEY);
    const allBookings = bookings ? JSON.parse(bookings) : [];
    
    if (userOnly) {
      const currentUser = getCurrentUser();
      if (!currentUser) return [];
      return allBookings.filter(b => b.userId === currentUser.id);
    }
    
    return allBookings;
  } catch (error) {
    console.error('Error reading bookings from localStorage:', error);
    return [];
  }
};

/**
 * Save a new booking to localStorage
 * @param {Object} booking - Booking object containing name, email, date, time, service
 * @returns {Object} Result object with success status and message
 */
export const saveBooking = (booking) => {
  try {
    const currentUser = getCurrentUser();
    if (!currentUser) {
      return {
        success: false,
        message: 'You must be logged in to create a booking.',
      };
    }
    
    const bookings = getAllBookings();
    
    // Check for double booking (same date and time)
    const isDoubleBooked = bookings.some(
      (b) => b.date === booking.date && b.time === booking.time
    );
    
    if (isDoubleBooked) {
      return {
        success: false,
        message: 'This time slot is already booked. Please choose another time.',
      };
    }
    
    // Generate unique ID and add user information
    const newBooking = {
      ...booking,
      id: Date.now().toString() + Math.random().toString(36).substr(2, 9),
      userId: currentUser.id,
      userName: currentUser.name,
      userEmail: currentUser.email,
      createdAt: new Date().toISOString(),
    };
    
    bookings.push(newBooking);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(bookings));
    
    return {
      success: true,
      message: 'Appointment booked successfully!',
      booking: newBooking,
    };
  } catch (error) {
    console.error('Error saving booking:', error);
    return {
      success: false,
      message: 'Failed to save booking. Please try again.',
    };
  }
};

/**
 * Delete a booking by ID
 * @param {string} bookingId - ID of the booking to delete
 * @returns {Object} Result object with success status and message
 */
export const deleteBooking = (bookingId) => {
  try {
    const bookings = getAllBookings();
    const filteredBookings = bookings.filter((b) => b.id !== bookingId);
    
    localStorage.setItem(STORAGE_KEY, JSON.stringify(filteredBookings));
    
    return {
      success: true,
      message: 'Appointment cancelled successfully.',
    };
  } catch (error) {
    console.error('Error deleting booking:', error);
    return {
      success: false,
      message: 'Failed to cancel booking. Please try again.',
    };
  }
};

/**
 * Check if a time slot is available
 * @param {string} date - Date in YYYY-MM-DD format
 * @param {string} time - Time in HH:MM format
 * @returns {boolean} True if slot is available
 */
export const isTimeSlotAvailable = (date, time) => {
  const bookings = getAllBookings();
  return !bookings.some((b) => b.date === date && b.time === time);
};
