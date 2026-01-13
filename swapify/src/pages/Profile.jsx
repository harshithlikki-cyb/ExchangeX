import React, { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import Footer from '../components/Footer';

const Profile = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { getUserById, getUserProducts } = useAppContext();
  const [activeTab, setActiveTab] = useState('products');
  const [isFollowing, setIsFollowing] = useState(false);

  const user = getUserById(id);
  const userProducts = getUserProducts(id);
  const availableProducts = userProducts.filter(p => p.status === 'Available');
  const swappedProducts = userProducts.filter(p => p.status === 'Swapped');

  if (!user) {
    return (
      <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px' }}>
        <div className="card" style={{ padding: '60px 40px', textAlign: 'center', maxWidth: '400px' }}>
          <span style={{ fontSize: '80px', display: 'block', marginBottom: '20px' }}>😕</span>
          <h2 style={{ fontSize: '24px', fontWeight: 'bold', color: '#1f2937', marginBottom: '12px' }}>User not found</h2>
          <p style={{ color: '#6b7280', marginBottom: '24px' }}>The profile you're looking for doesn't exist.</p>
          <Link to="/" className="btn-primary">Go Home</Link>
        </div>
      </div>
    );
  }

  return (
    <div style={{ minHeight: '100vh', background: 'linear-gradient(135deg, #eff6ff 0%, #f0fdf4 100%)' }}>
      <div style={{ maxWidth: '1000px', margin: '0 auto', padding: '30px 20px' }}>
        {/* Profile Header - Instagram Style */}
        <div className="card animate-slideDown" style={{ padding: '40px', marginBottom: '24px' }}>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '24px' }}>
            {/* Profile Picture */}
            <div style={{ position: 'relative' }}>
              <div style={{ 
                padding: '4px', 
                background: 'linear-gradient(135deg, #3b82f6, #10b981, #f97316)', 
                borderRadius: '50%',
                animation: 'glow 3s ease-in-out infinite'
              }}>
                <img 
                  src={user.profilePhoto} 
                  alt={user.name}
                  style={{ 
                    width: '140px', 
                    height: '140px', 
                    borderRadius: '50%', 
                    objectFit: 'cover',
                    border: '4px solid white'
                  }}
                />
              </div>
              <div style={{ 
                position: 'absolute', 
                bottom: '5px', 
                right: '5px', 
                background: 'linear-gradient(135deg, #10b981, #059669)', 
                width: '36px', 
                height: '36px', 
                borderRadius: '50%', 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center', 
                color: 'white', 
                fontSize: '18px',
                border: '3px solid white',
                boxShadow: '0 2px 10px rgba(0,0,0,0.2)'
              }}>
                ✓
              </div>
            </div>

            {/* User Info */}
            <div style={{ textAlign: 'center', width: '100%' }}>
              <h1 style={{ fontSize: '28px', fontWeight: 'bold', color: '#1f2937', marginBottom: '8px' }}>
                {user.name}
              </h1>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '16px', marginBottom: '12px', flexWrap: 'wrap' }}>
                <p style={{ color: '#6b7280', display: 'flex', alignItems: 'center', gap: '6px', fontSize: '15px' }}>
                  <span>📍</span> {user.location}
                </p>
                <p style={{ color: '#6b7280', display: 'flex', alignItems: 'center', gap: '6px', fontSize: '15px' }}>
                  <span>🎓</span> {user.education}
                </p>
              </div>
              <p style={{ color: '#4b5563', maxWidth: '600px', margin: '0 auto 24px', lineHeight: 1.6, fontSize: '15px' }}>
                {user.bio}
              </p>

              {/* Stats - Instagram Style */}
              <div style={{ 
                display: 'flex', 
                justifyContent: 'center', 
                gap: '40px', 
                padding: '24px', 
                background: 'linear-gradient(135deg, rgba(59, 130, 246, 0.05), rgba(16, 185, 129, 0.05))',
                borderRadius: '16px',
                flexWrap: 'wrap'
              }}>
                <div style={{ textAlign: 'center' }}>
                  <div style={{ 
                    fontSize: '28px', 
                    fontWeight: 'bold', 
                    background: 'linear-gradient(135deg, #3b82f6, #10b981)', 
                    WebkitBackgroundClip: 'text', 
                    WebkitTextFillColor: 'transparent',
                    marginBottom: '4px'
                  }}>
                    {userProducts.length}
                  </div>
                  <div style={{ fontSize: '13px', color: '#6b7280', fontWeight: '600' }}>Products</div>
                </div>
                <div style={{ textAlign: 'center' }}>
                  <div style={{ 
                    fontSize: '28px', 
                    fontWeight: 'bold', 
                    background: 'linear-gradient(135deg, #10b981, #f97316)', 
                    WebkitBackgroundClip: 'text', 
                    WebkitTextFillColor: 'transparent',
                    marginBottom: '4px'
                  }}>
                    {swappedProducts.length}
                  </div>
                  <div style={{ fontSize: '13px', color: '#6b7280', fontWeight: '600' }}>Swaps</div>
                </div>
                <div style={{ textAlign: 'center' }}>
                  <div style={{ 
                    fontSize: '28px', 
                    fontWeight: 'bold', 
                    background: 'linear-gradient(135deg, #f97316, #3b82f6)', 
                    WebkitBackgroundClip: 'text', 
                    WebkitTextFillColor: 'transparent',
                    marginBottom: '4px'
                  }}>
                    4.9⭐
                  </div>
                  <div style={{ fontSize: '13px', color: '#6b7280', fontWeight: '600' }}>Rating</div>
                </div>
                <div style={{ textAlign: 'center' }}>
                  <div style={{ 
                    fontSize: '28px', 
                    fontWeight: 'bold', 
                    background: 'linear-gradient(135deg, #3b82f6, #f97316)', 
                    WebkitBackgroundClip: 'text', 
                    WebkitTextFillColor: 'transparent',
                    marginBottom: '4px'
                  }}>
                    156
                  </div>
                  <div style={{ fontSize: '13px', color: '#6b7280', fontWeight: '600' }}>Followers</div>
                </div>
              </div>

              {/* Action Buttons */}
              <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', marginTop: '24px', flexWrap: 'wrap' }}>
                <button onClick={() => navigate('/chat/1')} className="btn-primary" style={{ padding: '12px 28px', cursor: 'pointer' }}>
                  💬 Message
                </button>
                <button 
                  onClick={() => setIsFollowing(!isFollowing)} 
                  className={isFollowing ? "btn-accent" : "btn-secondary"} 
                  style={{ padding: '12px 28px', cursor: 'pointer' }}
                >
                  {isFollowing ? '✓ Following' : '➕ Follow'}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Tabs - Instagram Style */}
        <div style={{ 
          display: 'flex', 
          gap: '8px', 
          marginBottom: '24px',
          borderBottom: '2px solid #e5e7eb',
          background: 'white',
          borderRadius: '16px 16px 0 0',
          padding: '0 20px'
        }}>
          <button
            onClick={() => setActiveTab('products')}
            style={{
              flex: 1,
              padding: '16px',
              border: 'none',
              background: 'transparent',
              color: activeTab === 'products' ? '#3b82f6' : '#6b7280',
              fontWeight: '600',
              fontSize: '15px',
              cursor: 'pointer',
              borderBottom: activeTab === 'products' ? '3px solid #3b82f6' : 'none',
              transition: 'all 0.3s ease',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '8px'
            }}
          >
            <span>📦</span> Products ({availableProducts.length})
          </button>
          <button
            onClick={() => setActiveTab('swapped')}
            style={{
              flex: 1,
              padding: '16px',
              border: 'none',
              background: 'transparent',
              color: activeTab === 'swapped' ? '#10b981' : '#6b7280',
              fontWeight: '600',
              fontSize: '15px',
              cursor: 'pointer',
              borderBottom: activeTab === 'swapped' ? '3px solid #10b981' : 'none',
              transition: 'all 0.3s ease',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '8px'
            }}
          >
            <span>✅</span> Swapped ({swappedProducts.length})
          </button>
        </div>

        {/* Products Grid - Instagram Style */}
        <div className="animate-slideUp">
          {activeTab === 'products' && (
            <>
              {availableProducts.length === 0 ? (
                <div className="card" style={{ padding: '80px 40px', textAlign: 'center' }}>
                  <span style={{ fontSize: '80px', display: 'block', marginBottom: '20px' }}>📭</span>
                  <h3 style={{ fontSize: '22px', fontWeight: 'bold', color: '#1f2937', marginBottom: '12px' }}>
                    No products available
                  </h3>
                  <p style={{ color: '#6b7280', marginBottom: '24px' }}>Start listing items to exchange!</p>
                  <button onClick={() => navigate('/')} className="btn-primary" style={{ cursor: 'pointer' }}>+ Add Product</button>
                </div>
              ) : (
                <div style={{ 
                  display: 'grid', 
                  gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', 
                  gap: '20px' 
                }}>
                  {availableProducts.map((product, index) => (
                    <div 
                      key={product.id} 
                      className={`card animate-slideUp stagger-${(index % 4) + 1}`}
                      style={{ animationFillMode: 'both' }}
                    >
                      <div className="product-image-container">
                        <img 
                          src={product.image} 
                          alt={product.name}
                          style={{ width: '100%', height: '200px', objectFit: 'cover' }}
                        />
                        <div className="product-image-overlay" style={{ display: 'flex', alignItems: 'flex-end', padding: '16px' }}>
                          <span className="badge-available">
                            {product.status}
                          </span>
                        </div>
                      </div>
                      <div style={{ padding: '18px' }}>
                        <h3 style={{ fontWeight: 'bold', fontSize: '17px', marginBottom: '10px', color: '#1f2937' }}>
                          {product.name}
                        </h3>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', fontSize: '14px', color: '#6b7280', marginBottom: '16px' }}>
                          <p style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <span>📦</span> {product.category}
                          </p>
                          <p style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <span>✨</span> {product.condition}
                          </p>
                        </div>
                        <Link 
                          to={`/request/${product.id}`}
                          className="btn-primary"
                          style={{ width: '100%', display: 'block', textAlign: 'center', padding: '12px' }}
                        >
                          🔄 Request Exchange
                        </Link>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </>
          )}

          {activeTab === 'swapped' && (
            <>
              {swappedProducts.length === 0 ? (
                <div className="card" style={{ padding: '80px 40px', textAlign: 'center' }}>
                  <span style={{ fontSize: '80px', display: 'block', marginBottom: '20px' }}>🎉</span>
                  <h3 style={{ fontSize: '22px', fontWeight: 'bold', color: '#1f2937', marginBottom: '12px' }}>
                    No completed swaps yet
                  </h3>
                  <p style={{ color: '#6b7280' }}>Your successful exchanges will appear here!</p>
                </div>
              ) : (
                <div style={{ 
                  display: 'grid', 
                  gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', 
                  gap: '20px' 
                }}>
                  {swappedProducts.map((product, index) => (
                    <div 
                      key={product.id} 
                      className={`card animate-slideUp stagger-${(index % 4) + 1}`}
                      style={{ animationFillMode: 'both' }}
                    >
                      <div className="product-image-container">
                        <img 
                          src={product.image} 
                          alt={product.name}
                          style={{ width: '100%', height: '200px', objectFit: 'cover', filter: 'grayscale(20%)' }}
                        />
                        <div className="product-image-overlay" style={{ display: 'flex', alignItems: 'flex-end', padding: '16px' }}>
                          <span className="badge-swapped">
                            {product.status}
                          </span>
                        </div>
                      </div>
                      <div style={{ padding: '18px' }}>
                        <h3 style={{ fontWeight: 'bold', fontSize: '17px', marginBottom: '10px', color: '#1f2937' }}>
                          {product.name}
                        </h3>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', fontSize: '14px', color: '#6b7280', marginBottom: '12px' }}>
                          <p style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <span>📦</span> {product.category}
                          </p>
                          <p style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <span>✨</span> {product.condition}
                          </p>
                        </div>
                        {product.review && (
                          <div className="review-card">
                            <div className="review-stars">
                              {'⭐'.repeat(product.review.rating)}
                            </div>
                            <p className="review-text">"{product.review.comment}"</p>
                            <p className="review-author">- {product.review.reviewer}</p>
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </>
          )}
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Profile;
