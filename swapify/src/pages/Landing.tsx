import React from 'react';
import { useNavigate } from 'react-router-dom';
import './Landing.css';

const Landing: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="landing-page">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="container">
          <h1 className="hero-title">Swapify</h1>
          <p className="hero-subtitle">Swap Smart, Live Sustainable</p>
          <p className="hero-description">
            Exchange products with fellow students. Turn what you don't need into what you want.
          </p>

          <div className="hero-buttons">
            <button 
              className="btn btn-primary"
              onClick={() => navigate('/auth?mode=signup')}
            >
              Get Started Free
            </button>
            <button 
              className="btn btn-secondary"
              onClick={() => navigate('/auth?mode=login')}
            >
              Sign In
            </button>
          </div>

          {/* Stats */}
          <div className="stats-grid">
            <div className="stat-item">
              <div className="stat-number stat-blue">500+</div>
              <div className="stat-label">Successful Swaps</div>
            </div>
            <div className="stat-item">
              <div className="stat-number stat-green">200+</div>
              <div className="stat-label">Active Users</div>
            </div>
            <div className="stat-item">
              <div className="stat-number stat-gold">50+</div>
              <div className="stat-label">Universities</div>
            </div>
            <div className="stat-item">
              <div className="stat-number stat-purple">4.8★</div>
              <div className="stat-label">User Rating</div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="how-it-works-section">
        <div className="container">
          <h2 className="section-title">How It Works</h2>
          
          <div className="steps-grid">
            <div className="step-item">
              <div className="step-number step-blue">1</div>
              <h3 className="step-title">Sign Up</h3>
              <p className="step-description">Create your account in minutes</p>
            </div>
            
            <div className="step-item">
              <div className="step-number step-green">2</div>
              <h3 className="step-title">List Items</h3>
              <p className="step-description">Upload items you want to swap</p>
            </div>
            
            <div className="step-item">
              <div className="step-number step-purple">3</div>
              <h3 className="step-title">Find & Request</h3>
              <p className="step-description">Browse and send swap requests</p>
            </div>
            
            <div className="step-item">
              <div className="step-number step-gold">4</div>
              <h3 className="step-title">Meet & Swap</h3>
              <p className="step-description">Complete your exchange safely</p>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="features-section">
        <div className="container">
          <h2 className="section-title">Why Choose Swapify?</h2>
          
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">🌍</div>
              <h3 className="feature-title">Eco-Friendly</h3>
              <p className="feature-description">Reduce waste and promote sustainability</p>
            </div>
            
            <div className="feature-card">
              <div className="feature-icon">💰</div>
              <h3 className="feature-title">Save Money</h3>
              <p className="feature-description">Get what you need without spending</p>
            </div>
            
            <div className="feature-card">
              <div className="feature-icon">🏫</div>
              <h3 className="feature-title">Campus Community</h3>
              <p className="feature-description">Connect with fellow students</p>
            </div>
            
            <div className="feature-card">
              <div className="feature-icon">📍</div>
              <h3 className="feature-title">Location-Based</h3>
              <p className="feature-description">Find items near you</p>
            </div>
            
            <div className="feature-card">
              <div className="feature-icon">⭐</div>
              <h3 className="feature-title">Trust & Reviews</h3>
              <p className="feature-description">Build trust through reviews</p>
            </div>
            
            <div className="feature-card">
              <div className="feature-icon">💬</div>
              <h3 className="feature-title">Easy Chat</h3>
              <p className="feature-description">Direct communication with users</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cta-section">
        <div className="container">
          <h2 className="cta-title">Ready to Start Swapping?</h2>
          <p className="cta-description">Join thousands of students swapping smart!</p>
          <button 
            className="btn btn-white"
            onClick={() => navigate('/auth?mode=signup')}
          >
            Join Swapify Today
          </button>
        </div>
      </section>
    </div>
  );
};

export default Landing;