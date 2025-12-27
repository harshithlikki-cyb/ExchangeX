import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <nav className="navbar sticky top-0 z-50">
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '16px 20px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '8px', textDecoration: 'none' }}>
            <span style={{ fontSize: '28px' }} className="swap-icon">🔄</span>
            <span style={{ fontSize: '24px', fontWeight: 'bold', background: 'linear-gradient(135deg, #6366f1, #a855f7)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
              Swapify
            </span>
          </Link>
          
          {/* Desktop Menu */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }} className="hidden md:flex">
            <Link to="/" className="nav-link">Home</Link>
            <Link to="/profile/1" className="nav-link">Profile</Link>
            <Link to="/requests" className="nav-link">Requests</Link>
            <Link to="/" className="btn-primary" style={{ marginLeft: '12px' }}>Start Swapping</Link>
          </div>

          {/* Mobile Menu Button */}
          <button 
            style={{ padding: '8px', background: 'none', border: 'none', cursor: 'pointer' }}
            className="md:hidden"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            <svg style={{ width: '24px', height: '24px' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {mobileMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div style={{ marginTop: '16px', paddingBottom: '16px' }} className="md:hidden animate-slideDown">
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <Link to="/" className="nav-link" onClick={() => setMobileMenuOpen(false)}>🏠 Home</Link>
              <Link to="/profile/1" className="nav-link" onClick={() => setMobileMenuOpen(false)}>👤 Profile</Link>
              <Link to="/requests" className="nav-link" onClick={() => setMobileMenuOpen(false)}>📋 Requests</Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
