import React from 'react';

/**
 * Navbar Component
 * Displays the application header/navigation bar
 */
const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="navbar-container">
        <h1 className="navbar-logo">
          <span className="logo-icon">📅</span>
          Booking Appointments
        </h1>
        <p className="navbar-tagline">Schedule your appointment easily</p>
      </div>
    </nav>
  );
};

export default Navbar;
