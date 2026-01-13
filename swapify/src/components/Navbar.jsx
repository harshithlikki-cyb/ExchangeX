import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

const Navbar = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const isActive = (path) => {
    if (path === '/') return location.pathname === '/';
    return location.pathname.startsWith(path);
  };

  const handleNavigation = (path) => {
    navigate(path);
    setMobileMenuOpen(false);
  };

  const scrollToProducts = () => {
    if (location.pathname !== '/') {
      navigate('/');
      setTimeout(() => {
        const element = document.getElementById('products-section');
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 200);
    } else {
      const element = document.getElementById('products-section');
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <nav style={{
      background: 'rgba(255, 255, 255, 0.98)',
      backdropFilter: 'blur(20px)',
      boxShadow: '0 4px 30px rgba(0, 0, 0, 0.1)',
      position: 'sticky',
      top: 0,
      zIndex: 1000,
      borderBottom: '1px solid rgba(255, 255, 255, 0.2)'
    }}>
      <div style={{ 
        maxWidth: '1400px', 
        margin: '0 auto', 
        padding: '12px 24px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center'
      }}>
        {/* Logo */}
        <button
          onClick={() => handleNavigation('/')}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            padding: '8px',
            borderRadius: '12px',
            transition: 'all 0.3s ease'
          }}
          onMouseEnter={(e) => e.target.style.background = 'rgba(59, 130, 246, 0.05)'}
          onMouseLeave={(e) => e.target.style.background = 'none'}
        >
          <div style={{
            fontSize: '32px',
            animation: 'swapRotate 4s linear infinite'
          }}>
            🔄
          </div>
          <span style={{
            fontSize: '28px',
            fontWeight: 'bold',
            background: 'linear-gradient(135deg, #3b82f6 0%, #10b981 50%, #f97316 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text'
          }}>
            Swapify
          </span>
        </button>

        {/* Desktop Navigation */}
        <div style={{ 
          display: 'none',
          alignItems: 'center',
          gap: '8px'
        }} className="desktop-nav">
          <button
            onClick={() => handleNavigation('/')}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              padding: '10px 16px',
              borderRadius: '12px',
              border: 'none',
              background: isActive('/') 
                ? 'linear-gradient(135deg, #3b82f6, #10b981)' 
                : 'transparent',
              color: isActive('/') ? 'white' : '#4b5563',
              fontWeight: '600',
              fontSize: '14px',
              cursor: 'pointer',
              transition: 'all 0.3s ease',
              boxShadow: isActive('/') 
                ? '0 4px 15px rgba(59, 130, 246, 0.3)' 
                : 'none'
            }}
            onMouseEnter={(e) => {
              if (!isActive('/')) {
                e.target.style.background = 'rgba(59, 130, 246, 0.1)';
                e.target.style.color = '#3b82f6';
              }
            }}
            onMouseLeave={(e) => {
              if (!isActive('/')) {
                e.target.style.background = 'transparent';
                e.target.style.color = '#4b5563';
              }
            }}
          >
            <span>🏠</span>
            <span>Home</span>
          </button>

          <button
            onClick={() => handleNavigation('/profile/1')}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              padding: '10px 16px',
              borderRadius: '12px',
              border: 'none',
              background: isActive('/profile') 
                ? 'linear-gradient(135deg, #3b82f6, #10b981)' 
                : 'transparent',
              color: isActive('/profile') ? 'white' : '#4b5563',
              fontWeight: '600',
              fontSize: '14px',
              cursor: 'pointer',
              transition: 'all 0.3s ease',
              boxShadow: isActive('/profile') 
                ? '0 4px 15px rgba(59, 130, 246, 0.3)' 
                : 'none'
            }}
            onMouseEnter={(e) => {
              if (!isActive('/profile')) {
                e.target.style.background = 'rgba(59, 130, 246, 0.1)';
                e.target.style.color = '#3b82f6';
              }
            }}
            onMouseLeave={(e) => {
              if (!isActive('/profile')) {
                e.target.style.background = 'transparent';
                e.target.style.color = '#4b5563';
              }
            }}
          >
            <span>👤</span>
            <span>Profile</span>
          </button>

          <button
            onClick={() => handleNavigation('/requests')}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              padding: '10px 16px',
              borderRadius: '12px',
              border: 'none',
              background: isActive('/requests') 
                ? 'linear-gradient(135deg, #3b82f6, #10b981)' 
                : 'transparent',
              color: isActive('/requests') ? 'white' : '#4b5563',
              fontWeight: '600',
              fontSize: '14px',
              cursor: 'pointer',
              transition: 'all 0.3s ease',
              boxShadow: isActive('/requests') 
                ? '0 4px 15px rgba(59, 130, 246, 0.3)' 
                : 'none'
            }}
            onMouseEnter={(e) => {
              if (!isActive('/requests')) {
                e.target.style.background = 'rgba(59, 130, 246, 0.1)';
                e.target.style.color = '#3b82f6';
              }
            }}
            onMouseLeave={(e) => {
              if (!isActive('/requests')) {
                e.target.style.background = 'transparent';
                e.target.style.color = '#4b5563';
              }
            }}
          >
            <span>📋</span>
            <span>Requests</span>
          </button>

          <button
            onClick={() => handleNavigation('/chat')}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              padding: '10px 16px',
              borderRadius: '12px',
              border: 'none',
              background: isActive('/chat') 
                ? 'linear-gradient(135deg, #3b82f6, #10b981)' 
                : 'transparent',
              color: isActive('/chat') ? 'white' : '#4b5563',
              fontWeight: '600',
              fontSize: '14px',
              cursor: 'pointer',
              transition: 'all 0.3s ease',
              boxShadow: isActive('/chat') 
                ? '0 4px 15px rgba(59, 130, 246, 0.3)' 
                : 'none'
            }}
            onMouseEnter={(e) => {
              if (!isActive('/chat')) {
                e.target.style.background = 'rgba(59, 130, 246, 0.1)';
                e.target.style.color = '#3b82f6';
              }
            }}
            onMouseLeave={(e) => {
              if (!isActive('/chat')) {
                e.target.style.background = 'transparent';
                e.target.style.color = '#4b5563';
              }
            }}
          >
            <span>💬</span>
            <span>Chat</span>
          </button>

          <button
            onClick={scrollToProducts}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              padding: '12px 24px',
              borderRadius: '25px',
              border: 'none',
              background: 'linear-gradient(135deg, #f97316, #fb923c)',
              color: 'white',
              fontWeight: '700',
              fontSize: '14px',
              cursor: 'pointer',
              transition: 'all 0.3s ease',
              boxShadow: '0 4px 15px rgba(249, 115, 22, 0.4)',
              marginLeft: '16px'
            }}
            onMouseEnter={(e) => {
              e.target.style.transform = 'translateY(-2px)';
              e.target.style.boxShadow = '0 6px 20px rgba(249, 115, 22, 0.5)';
            }}
            onMouseLeave={(e) => {
              e.target.style.transform = 'translateY(0)';
              e.target.style.boxShadow = '0 4px 15px rgba(249, 115, 22, 0.4)';
            }}
          >
            <span>🚀</span>
            <span>Start Swapping</span>
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          style={{
            display: 'block',
            padding: '12px',
            background: mobileMenuOpen 
              ? 'linear-gradient(135deg, #3b82f6, #10b981)' 
              : 'rgba(59, 130, 246, 0.1)',
            border: 'none',
            borderRadius: '12px',
            cursor: 'pointer',
            transition: 'all 0.3s ease'
          }}
          className="mobile-menu-btn"
        >
          <svg 
            style={{ 
              width: '24px', 
              height: '24px', 
              color: mobileMenuOpen ? 'white' : '#3b82f6',
              transition: 'transform 0.3s ease',
              transform: mobileMenuOpen ? 'rotate(90deg)' : 'rotate(0deg)'
            }} 
            fill="none" 
            stroke="currentColor" 
            viewBox="0 0 24 24"
          >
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
        <div style={{
          background: 'rgba(255, 255, 255, 0.98)',
          backdropFilter: 'blur(20px)',
          borderTop: '1px solid rgba(59, 130, 246, 0.1)',
          padding: '20px 24px',
          animation: 'slideDown 0.3s ease-out'
        }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <button
              onClick={() => handleNavigation('/')}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                padding: '14px 16px',
                borderRadius: '12px',
                border: 'none',
                background: isActive('/') 
                  ? 'linear-gradient(135deg, #3b82f6, #10b981)' 
                  : 'rgba(59, 130, 246, 0.05)',
                color: isActive('/') ? 'white' : '#1f2937',
                fontWeight: '600',
                fontSize: '16px',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                width: '100%',
                textAlign: 'left'
              }}
            >
              <span style={{ fontSize: '20px' }}>🏠</span>
              <span>Home</span>
            </button>

            <button
              onClick={() => handleNavigation('/profile/1')}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                padding: '14px 16px',
                borderRadius: '12px',
                border: 'none',
                background: isActive('/profile') 
                  ? 'linear-gradient(135deg, #3b82f6, #10b981)' 
                  : 'rgba(59, 130, 246, 0.05)',
                color: isActive('/profile') ? 'white' : '#1f2937',
                fontWeight: '600',
                fontSize: '16px',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                width: '100%',
                textAlign: 'left'
              }}
            >
              <span style={{ fontSize: '20px' }}>👤</span>
              <span>Profile</span>
            </button>

            <button
              onClick={() => handleNavigation('/requests')}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                padding: '14px 16px',
                borderRadius: '12px',
                border: 'none',
                background: isActive('/requests') 
                  ? 'linear-gradient(135deg, #3b82f6, #10b981)' 
                  : 'rgba(59, 130, 246, 0.05)',
                color: isActive('/requests') ? 'white' : '#1f2937',
                fontWeight: '600',
                fontSize: '16px',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                width: '100%',
                textAlign: 'left'
              }}
            >
              <span style={{ fontSize: '20px' }}>📋</span>
              <span>Requests</span>
            </button>

            <button
              onClick={() => handleNavigation('/chat')}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                padding: '14px 16px',
                borderRadius: '12px',
                border: 'none',
                background: isActive('/chat') 
                  ? 'linear-gradient(135deg, #3b82f6, #10b981)' 
                  : 'rgba(59, 130, 246, 0.05)',
                color: isActive('/chat') ? 'white' : '#1f2937',
                fontWeight: '600',
                fontSize: '16px',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                width: '100%',
                textAlign: 'left'
              }}
            >
              <span style={{ fontSize: '20px' }}>💬</span>
              <span>Chat</span>
            </button>

            <button
              onClick={() => {
                setMobileMenuOpen(false);
                scrollToProducts();
              }}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '12px',
                padding: '16px',
                borderRadius: '12px',
                border: 'none',
                background: 'linear-gradient(135deg, #f97316, #fb923c)',
                color: 'white',
                fontWeight: '700',
                fontSize: '16px',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                width: '100%',
                marginTop: '8px',
                boxShadow: '0 4px 15px rgba(249, 115, 22, 0.4)'
              }}
            >
              <span style={{ fontSize: '20px' }}>🚀</span>
              <span>Start Swapping</span>
            </button>
          </div>
        </div>
      )}

      <style>{`
        @media (min-width: 768px) {
          .desktop-nav {
            display: flex !important;
          }
          .mobile-menu-btn {
            display: none !important;
          }
        }
        
        @keyframes slideDown {
          from {
            opacity: 0;
            transform: translateY(-10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </nav>
  );
};

export default Navbar;