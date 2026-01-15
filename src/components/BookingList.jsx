import React, { useState } from 'react';
import { deleteBooking } from '../services/bookingService';

/**
 * BookingList Component
 * Displays all booked appointments with delete functionality
 */
const BookingList = ({ bookings, onBookingDeleted }) => {
  const [message, setMessage] = useState({ type: '', text: '' });
  const [deletingId, setDeletingId] = useState(null);

  /**
   * Handle booking deletion
   * @param {string} bookingId - ID of booking to delete
   */
  const handleDelete = (bookingId) => {
    // Confirm deletion
    if (!window.confirm('Are you sure you want to cancel this appointment?')) {
      return;
    }

    setDeletingId(bookingId);
    setMessage({ type: '', text: '' });

    const result = deleteBooking(bookingId);

    if (result.success) {
      setMessage({
        type: 'success',
        text: result.message,
      });
      
      // Notify parent component
      if (onBookingDeleted) {
        onBookingDeleted(bookingId);
      }

      // Clear message after 3 seconds
      setTimeout(() => {
        setMessage({ type: '', text: '' });
      }, 3000);
    } else {
      setMessage({
        type: 'error',
        text: result.message,
      });
    }

    setDeletingId(null);
  };

  /**
   * Format date for display
   * @param {string} dateString - Date in YYYY-MM-DD format
   * @returns {string} Formatted date
   */
  const formatDate = (dateString) => {
    const date = new Date(dateString + 'T00:00:00');
    return date.toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  /**
   * Format time for display
   * @param {string} timeString - Time in HH:MM format
   * @returns {string} Formatted time
   */
  const formatTime = (timeString) => {
    const [hours, minutes] = timeString.split(':');
    const hour = parseInt(hours, 10);
    const ampm = hour >= 12 ? 'PM' : 'AM';
    const displayHour = hour % 12 || 12;
    return `${displayHour}:${minutes} ${ampm}`;
  };

  /**
   * Sort bookings by date and time (upcoming first)
   */
  const sortedBookings = [...bookings].sort((a, b) => {
    const dateTimeA = new Date(`${a.date}T${a.time}`);
    const dateTimeB = new Date(`${b.date}T${b.time}`);
    return dateTimeA - dateTimeB;
  });

  /**
   * Check if booking is in the past
   */
  const isPastBooking = (date, time) => {
    const bookingDateTime = new Date(`${date}T${time}`);
    return bookingDateTime < new Date();
  };

  return (
    <div className="booking-list-container">
      <h2 className="list-title">
        Your Appointments
        {bookings.length > 0 && (
          <span className="booking-count">{bookings.length}</span>
        )}
      </h2>

      {/* Message display */}
      {message.text && (
        <div className={`message ${message.type}`}>
          {message.text}
        </div>
      )}

      {/* Empty state */}
      {bookings.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">📭</div>
          <p>No appointments booked yet.</p>
          <p className="empty-subtitle">Book your first appointment above!</p>
        </div>
      ) : (
        <div className="bookings-grid">
          {sortedBookings.map((booking) => {
            const isPast = isPastBooking(booking.date, booking.time);
            
            return (
              <div 
                key={booking.id} 
                className={`booking-card ${isPast ? 'past' : ''}`}
              >
                {/* Booking header */}
                <div className="booking-header">
                  <div className="booking-service">
                    <span className="service-icon">🏥</span>
                    <span className="service-name">{booking.service}</span>
                  </div>
                  {isPast && (
                    <span className="past-badge">Past</span>
                  )}
                </div>

                {/* Booking details */}
                <div className="booking-details">
                  <div className="detail-row">
                    <span className="detail-icon">👤</span>
                    <span className="detail-text">{booking.name}</span>
                  </div>
                  <div className="detail-row">
                    <span className="detail-icon">📧</span>
                    <span className="detail-text">{booking.email}</span>
                  </div>
                  <div className="detail-row">
                    <span className="detail-icon">📅</span>
                    <span className="detail-text">{formatDate(booking.date)}</span>
                  </div>
                  <div className="detail-row">
                    <span className="detail-icon">🕒</span>
                    <span className="detail-text">{formatTime(booking.time)}</span>
                  </div>
                </div>

                {/* Delete button */}
                <button
                  onClick={() => handleDelete(booking.id)}
                  className="btn btn-danger"
                  disabled={deletingId === booking.id}
                >
                  {deletingId === booking.id ? 'Cancelling...' : 'Cancel Appointment'}
                </button>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default BookingList;
