import React from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { useAuth } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import AuthNavbar from './components/AuthNavbar';

// Public pages
import Landing from './pages/Landing';
import Auth from './pages/Auth';

// Protected pages
import ProfileSetup from './pages/ProfileSetup';
import Dashboard from './pages/Dashboard';
import Profile from './pages/Profile';
import MyProducts from './pages/MyProducts';
import Chat from './pages/Chat';
import Requests from './pages/Requests';
import RequestForm from './pages/RequestForm';

function App() {
  const { isAuthenticated, isLoading, user } = useAuth();
  const location = useLocation();

  // Don't show navbar on profile setup page
  const showNavbar = isAuthenticated && location.pathname !== '/profile-setup';

  if (isLoading) {
    return (
      <div style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'linear-gradient(135deg, #ecfeff 0%, #d1fae5 100%)'
      }}>
        <div style={{ textAlign: 'center' }}>
          <div className="spinner" style={{ margin: '0 auto' }}></div>
          <p style={{ marginTop: '1rem', color: '#64748b' }}>Loading Swapify...</p>
        </div>
      </div>
    );
  }

  return (
    <>
      {showNavbar && <AuthNavbar />}
      
      <main>
        <Routes>
          {/* Public routes */}
          <Route 
            path="/" 
            element={isAuthenticated ? <Navigate to="/dashboard" replace /> : <Landing />} 
          />
          <Route 
            path="/auth" 
            element={isAuthenticated ? <Navigate to="/dashboard" replace /> : <Auth />} 
          />

          {/* Profile Setup - Required after signup */}
          <Route 
            path="/profile-setup" 
            element={
              <ProtectedRoute>
                {user?.profileComplete ? <Navigate to="/dashboard" replace /> : <ProfileSetup />}
              </ProtectedRoute>
            } 
          />

          {/* Protected routes */}
          <Route 
            path="/dashboard" 
            element={
              <ProtectedRoute>
                {!user?.profileComplete ? <Navigate to="/profile-setup" replace /> : <Dashboard />}
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/profile" 
            element={
              <ProtectedRoute>
                <Profile />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/my-products" 
            element={
              <ProtectedRoute>
                <MyProducts />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/chat" 
            element={
              <ProtectedRoute>
                <Chat />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/requests" 
            element={
              <ProtectedRoute>
                <Requests />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/request/:id" 
            element={
              <ProtectedRoute>
                <RequestForm />
              </ProtectedRoute>
            } 
          />

          {/* Catch all route */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
    </>
  );
}

export default App;