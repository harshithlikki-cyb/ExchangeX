import { Outlet, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import Navbar from './Navbar';
import FloatingNav from './FloatingNav';

const Layout = () => {
  const location = useLocation();
  
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  return (
    <>
      <Navbar />
      <main style={{ paddingBottom: '100px', minHeight: '100vh' }}>
        <Outlet />
      </main>
      <FloatingNav />
    </>
  );
};

export default Layout;