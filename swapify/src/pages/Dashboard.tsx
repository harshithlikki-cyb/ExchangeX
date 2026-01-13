import React from 'react';
import { useAuth } from '../context/AuthContext';
import './Dashboard.css';

const Dashboard: React.FC = () => {
  const { user } = useAuth();

  return (
    <div className="dashboard-page">
      {/* Welcome Header */}
      <div className="dashboard-header">
        <div className="container">
          <div className="header-content">
            <img
              src={user?.avatar}
              alt={user?.name}
              className="user-avatar"
            />
            <div className="header-text">
              <h1 className="welcome-title">Welcome back, {user?.name}!</h1>
              <p className="welcome-subtitle">Ready to find your next swap?</p>
            </div>
          </div>
        </div>
      </div>

      <div className="container dashboard-content">
        {/* Quick Stats */}
        <div className="stats-section">
          <div className="stat-card">
            <div className="stat-value stat-blue">1</div>
            <div className="stat-label">Your Products</div>
          </div>
          <div className="stat-card">
            <div className="stat-value stat-green">0</div>
            <div className="stat-label">Active Swaps</div>
          </div>
          <div className="stat-card">
            <div className="stat-value stat-gold">0</div>
            <div className="stat-label">Completed</div>
          </div>
          <div className="stat-card">
            <div className="stat-value stat-purple">5.0★</div>
            <div className="stat-label">Rating</div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="actions-section">
          <h2 className="section-heading">Quick Actions</h2>
          <div className="actions-grid">
            <button className="action-card action-blue">
              <div className="action-icon">📦</div>
              <div className="action-title">Add Product</div>
              <div className="action-description">List something to swap</div>
            </button>
            
            <button className="action-card action-green">
              <div className="action-icon">🔍</div>
              <div className="action-title">Browse Products</div>
              <div className="action-description">Find items to swap</div>
            </button>
            
            <button className="action-card action-purple">
              <div className="action-icon">💬</div>
              <div className="action-title">Messages</div>
              <div className="action-description">Check your chats</div>
            </button>
          </div>
        </div>

        {/* Empty State */}
        <div className="empty-section">
          <div className="empty-icon">📦</div>
          <h3 className="empty-title">No products yet</h3>
          <p className="empty-description">Start by adding your first product to swap!</p>
          <button className="btn-add-product">Add Your First Product</button>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;