import React, { useState } from 'react';
import { AuthProvider } from './context/AuthContext';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Auth from './pages/Auth';
import ProtectedRoute from './components/ProtectedRoute';
import './styles/app.css';

/**
 * Main App Component
 * Root component that sets up the application structure with authentication
 */
function App() {
  const [currentPage, setCurrentPage] = useState('home');

  const handleNavigate = (page) => {
    setCurrentPage(page);
  };

  return (
    <AuthProvider>
      <div className="app">
        <Navbar onNavigate={handleNavigate} currentPage={currentPage} />
        <main className="main-content">
          {currentPage === 'home' && (
            <ProtectedRoute fallback={<Auth onAuthSuccess={() => handleNavigate('home')} />}>
              <Home />
            </ProtectedRoute>
          )}
          {currentPage === 'auth' && (
            <Auth onAuthSuccess={() => handleNavigate('home')} />
          )}
        </main>
        <footer className="footer">
          <p>&copy; 2026 Booking Appointments. All rights reserved.</p>
        </footer>
      </div>
    </AuthProvider>
  );
}

export default App;
