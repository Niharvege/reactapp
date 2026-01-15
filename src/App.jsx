import React from 'react';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import './styles/app.css';

/**
 * Main App Component
 * Root component that sets up the application structure
 */
function App() {
  return (
    <div className="app">
      <Navbar />
      <main className="main-content">
        <Home />
      </main>
      <footer className="footer">
        <p>&copy; 2026 Booking Appointments. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;
