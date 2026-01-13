import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './AuthNavbar.css';

const AuthNavbar: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, logout } = useAuth();
  const [showDropdown, setShowDropdown] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="auth-navbar">
      <div className="navbar-container">
        <div className="navbar-content">
          {/* Logo */}
          <div 
            onClick={() => navigate('/dashboard')}
            className="navbar-logo"
          >
            Swapify
          </div>

          {/* Desktop Navigation */}
          <div className="navbar-links">
            <button
              onClick={() => navigate('/dashboard')}
              className={`nav-link ${isActive('/dashboard') ? 'active' : ''}`}
            >
              🏠 Dashboard
            </button>
            <button
              onClick={() => navigate('/my-products')}
              className={`nav-link ${isActive('/my-products') ? 'active' : ''}`}
            >
              📦 My Products
            </button>
            <button
              onClick={() => navigate('/requests')}
              className={`nav-link ${isActive('/requests') ? 'active' : ''}`}
            >
              📋 Requests
            </button>
            <button
              onClick={() => navigate('/chat')}
              className={`nav-link ${isActive('/chat') ? 'active' : ''}`}
            >
              💬 Messages
            </button>
          </div>

          {/* User Menu */}
          <div className="user-menu">
            <button
              onClick={() => setShowDropdown(!showDropdown)}
              className="user-button"
            >
              <img
                src={user?.avatar}
                alt={user?.name}
                className="user-avatar-small"
              />
              <span className="user-name">{user?.name}</span>
              <svg
                className="dropdown-icon"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>

            {/* Dropdown */}
            {showDropdown && (
              <div className="dropdown-menu">
                <button
                  onClick={() => {
                    navigate('/profile');
                    setShowDropdown(false);
                  }}
                  className="dropdown-item"
                >
                  👤 My Profile
                </button>
                <div className="dropdown-divider"></div>
                <button
                  onClick={handleLogout}
                  className="dropdown-item logout"
                >
                  🚪 Sign Out
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default AuthNavbar;