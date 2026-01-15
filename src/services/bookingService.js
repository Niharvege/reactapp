/**
 * Booking Service
 * Handles all localStorage operations for booking appointments
 */

const STORAGE_KEY = 'bookingAppointments';

/**
 * Get all bookings from localStorage
 * @returns {Array} Array of booking objects
 */
export const getAllBookings = () => {
  try {
    const bookings = localStorage.getItem(STORAGE_KEY);
    return bookings ? JSON.parse(bookings) : [];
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
    
    // Generate unique ID
    const newBooking = {
      ...booking,
      id: Date.now().toString() + Math.random().toString(36).substr(2, 9),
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
