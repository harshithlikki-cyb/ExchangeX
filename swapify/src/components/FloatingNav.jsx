import { useNavigate, useLocation } from 'react-router-dom';

const FloatingNav = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const currentPath = location.pathname;

  const navItems = [
    { path: '/dashboard', icon: '🏠', label: 'Home' },
    { path: '/requests', icon: '📋', label: 'Requests' },
    { path: '/chat', icon: '💬', label: 'Chat' },
    { path: '/profile', icon: '👤', label: 'Profile' }
  ];

  const isActive = (path) => {
    if (path === '/dashboard') return currentPath === '/dashboard';
    if (path === '/chat') return currentPath.startsWith('/chat');
    if (path === '/profile') return currentPath.startsWith('/profile');
    return currentPath === path;
  };

  const handleNavClick = (path) => {
    navigate(path);
  };

  return (
    <nav style={{
      position: 'fixed',
      bottom: '20px',
      left: '50%',
      transform: 'translateX(-50%)',
      background: 'rgba(255, 255, 255, 0.98)',
      backdropFilter: 'blur(20px)',
      padding: '10px 20px',
      borderRadius: '50px',
      boxShadow: '0 10px 40px rgba(0, 0, 0, 0.15), 0 0 0 1px rgba(0, 0, 0, 0.05)',
      zIndex: 9999,
      display: 'flex',
      gap: '6px'
    }}>
      {navItems.map((item) => (
        <button
          key={item.path}
          onClick={() => handleNavClick(item.path)}
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '4px',
            padding: '10px 16px',
            borderRadius: '25px',
            cursor: 'pointer',
            transition: 'all 0.3s ease',
            border: 'none',
            color: isActive(item.path) ? 'white' : '#6b7280',
            fontSize: '11px',
            fontWeight: '600',
            background: isActive(item.path) 
              ? 'linear-gradient(135deg, #3b82f6, #10b981)' 
              : 'transparent',
            boxShadow: isActive(item.path) 
              ? '0 4px 15px rgba(59, 130, 246, 0.4)' 
              : 'none',
            transform: isActive(item.path) ? 'translateY(-2px)' : 'none'
          }}
        >
          <span style={{ fontSize: '20px' }}>{item.icon}</span>
          <span>{item.label}</span>
        </button>
      ))}
    </nav>
  );
};

export default FloatingNav;