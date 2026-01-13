import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

const Footer = () => {
  const navigate = useNavigate();

  const scrollToSection = (sectionId) => {
    navigate('/');
    setTimeout(() => {
      const element = document.getElementById(sectionId);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }, 100);
  };

  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-section">
          <h3>🔄 Swapify</h3>
          <p style={{ color: '#94a3b8', fontSize: '14px', lineHeight: 1.6 }}>
            Your trusted campus exchange marketplace. Swap smart, live sustainable, and build community with fellow students.
          </p>
          <div className="footer-social">
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="footer-social-icon">📘</a>
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="footer-social-icon">📷</a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="footer-social-icon">🐦</a>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="footer-social-icon">💼</a>
          </div>
        </div>

        <div className="footer-section">
          <h3>Quick Links</h3>
          <div className="footer-links">
            <Link to="/" className="footer-link">Home</Link>
            <Link to="/requests" className="footer-link">My Requests</Link>
            <Link to="/profile/1" className="footer-link">Profile</Link>
            <Link to="/chat/1" className="footer-link">Messages</Link>
            <span onClick={() => scrollToSection('how-it-works')} className="footer-link" style={{ cursor: 'pointer' }}>How It Works</span>
          </div>
        </div>

        <div className="footer-section">
          <h3>Categories</h3>
          <div className="footer-links">
            <Link to="/?category=Electronics" className="footer-link">Electronics</Link>
            <Link to="/?category=Books" className="footer-link">Books</Link>
            <Link to="/?category=Fashion" className="footer-link">Fashion</Link>
            <Link to="/?category=Sports" className="footer-link">Sports</Link>
            <Link to="/?category=Home" className="footer-link">Home & Living</Link>
          </div>
        </div>

        <div className="footer-section">
          <h3>Support</h3>
          <div className="footer-links">
            <Link to="/help" className="footer-link">Help Center</Link>
            <Link to="/safety" className="footer-link">Safety Guidelines</Link>
            <Link to="/terms" className="footer-link">Terms of Service</Link>
            <Link to="/privacy" className="footer-link">Privacy Policy</Link>
            <Link to="/contact" className="footer-link">Contact Us</Link>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© 2024 Swapify. Made with 💚 for sustainable campus living.</p>
        <p style={{ marginTop: '8px', fontSize: '12px' }}>Empowering students to exchange, connect, and thrive together.</p>
      </div>
    </footer>
  );
};

export default Footer;
