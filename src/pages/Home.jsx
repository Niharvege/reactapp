import React, { useState, useEffect } from 'react';
import BookingForm from '../components/BookingForm';
import BookingList from '../components/BookingList';
import { getAllBookings } from '../services/bookingService';

/**
 * Home Page Component
 * Main page that contains the booking form and list of bookings
 */
const Home = () => {
  const [bookings, setBookings] = useState([]);

  /**
   * Load bookings from localStorage on component mount
   */
  useEffect(() => {
    loadBookings();
  }, []);

  /**
   * Load all bookings for the current user
   */
  const loadBookings = () => {
    const userBookings = getAllBookings(true); // true = user's bookings only
    setBookings(userBookings);
  };

  /**
   * Handle new booking added
   */
  const handleBookingAdded = (newBooking) => {
    setBookings((prev) => [...prev, newBooking]);
  };

  /**
   * Handle booking deleted
   */
  const handleBookingDeleted = (deletedId) => {
    setBookings((prev) => prev.filter((booking) => booking.id !== deletedId));
  };

  return (
    <div className="home-page">
      <div className="container">
        {/* Booking Form Section */}
        <section className="section">
          <BookingForm onBookingAdded={handleBookingAdded} />
        </section>

        {/* Divider */}
        <div className="divider"></div>

        {/* Bookings List Section */}
        <section className="section">
          <BookingList 
            bookings={bookings} 
            onBookingDeleted={handleBookingDeleted}
          />
        </section>
      </div>
    </div>
  );
};

export default Home;
