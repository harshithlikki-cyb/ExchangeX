import React, { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import Footer from '../components/Footer';

const RequestForm = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { getProductById, getUserById, getAvailableProducts, createRequest } = useAppContext();

  const product = getProductById(id);
  const owner = getUserById(product?.userId);
  const myProducts = getAvailableProducts().filter(p => p.userId === 1);

  const [formData, setFormData] = useState({
    myProductId: '',
    message: '',
    mobile: '',
    location: ''
  });

  const [showSuccess, setShowSuccess] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    
    const request = {
      productId: parseInt(id),
      requesterId: 1,
      ownerId: product.userId,
      offeredProductId: parseInt(formData.myProductId),
      message: formData.message,
      mobile: formData.mobile,
      preferredLocation: formData.location
    };

    createRequest(request);
    setShowSuccess(true);
    
    setTimeout(() => {
      navigate('/');
    }, 2500);
  };

  if (!product) {
    return (
      <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px' }}>
        <div className="card" style={{ padding: '60px 40px', textAlign: 'center', maxWidth: '400px' }}>
          <span style={{ fontSize: '80px', display: 'block', marginBottom: '20px' }}>🔍</span>
          <h2 style={{ fontSize: '24px', fontWeight: 'bold', color: '#1f2937', marginBottom: '12px' }}>Product not found</h2>
          <p style={{ color: '#6b7280', marginBottom: '24px' }}>The product you're looking for doesn't exist.</p>
          <Link to="/" className="btn-primary">Go Home</Link>
        </div>
      </div>
    );
  }

  if (showSuccess) {
    return (
      <div style={{ 
        minHeight: '100vh', 
        background: 'linear-gradient(135deg, #eff6ff 0%, #f0fdf4 100%)',
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'center',
        padding: '20px'
      }}>
        <div className="card animate-scaleIn" style={{ padding: '50px 40px', textAlign: 'center', maxWidth: '400px' }}>
          <div className="success-checkmark">
            <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h2 style={{ fontSize: '26px', fontWeight: 'bold', color: '#1f2937', marginBottom: '12px' }}>Request Sent! 🎉</h2>
          <p style={{ color: '#6b7280', marginBottom: '8px' }}>The owner will review your request soon.</p>
          <p style={{ color: '#9ca3af', fontSize: '14px' }}>Redirecting to home...</p>
        </div>
      </div>
    );
  }

  return (
    <div style={{ minHeight: '100vh', background: 'linear-gradient(135deg, #eff6ff 0%, #f0fdf4 100%)' }}>
      <div style={{ maxWidth: '600px', margin: '0 auto', padding: '30px 20px' }}>
        {/* Back Button */}
        <Link 
          to="/" 
          style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', color: '#3b82f6', textDecoration: 'none', marginBottom: '24px', fontWeight: '600' }}
        >
          ← Back to Products
        </Link>

        {/* Header */}
        <div className="animate-slideDown" style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '24px' }}>
          <span style={{ fontSize: '32px' }}>🔄</span>
          <h1 style={{ fontSize: '28px', fontWeight: 'bold', color: '#1f2937' }}>Request Exchange</h1>
        </div>

        {/* Product Info Card */}
        <div className="card animate-slideUp" style={{ padding: '20px', marginBottom: '20px' }}>
          <div style={{ display: 'flex', gap: '16px', alignItems: 'center', flexWrap: 'wrap' }}>
            <img 
              src={product.image} 
              alt={product.name}
              style={{ width: '90px', height: '90px', objectFit: 'cover', borderRadius: '12px' }}
            />
            <div style={{ flex: 1, minWidth: '150px' }}>
              <h3 style={{ fontWeight: 'bold', fontSize: '18px', color: '#1f2937', marginBottom: '6px' }}>{product.name}</h3>
              <p style={{ fontSize: '14px', color: '#6b7280', marginBottom: '4px' }}>📦 {product.category}</p>
              <p style={{ fontSize: '14px', color: '#6b7280', marginBottom: '4px' }}>📍 {product.location}</p>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginTop: '8px' }}>
                <img 
                  src={owner?.profilePhoto || 'https://i.pravatar.cc/150'} 
                  alt={owner?.name}
                  style={{ width: '28px', height: '28px', borderRadius: '50%', objectFit: 'cover' }}
                />
                <span style={{ fontSize: '13px', color: '#4b5563' }}>Owner: {owner?.name}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Request Form */}
        <form onSubmit={handleSubmit} className="card animate-slideUp stagger-1" style={{ padding: '24px' }}>
          {/* Select Product */}
          <div style={{ marginBottom: '20px' }}>
            <label style={{ display: 'block', fontWeight: '600', color: '#1f2937', marginBottom: '10px', fontSize: '15px' }}>
              🎁 Select Your Product to Exchange
            </label>
            <select
              required
              value={formData.myProductId}
              onChange={(e) => setFormData({...formData, myProductId: e.target.value})}
              style={{
                width: '100%',
                padding: '14px 16px',
                border: '2px solid #e5e7eb',
                borderRadius: '12px',
                fontSize: '15px',
                background: '#f9fafb',
                outline: 'none',
                cursor: 'pointer',
                transition: 'all 0.3s ease'
              }}
            >
              <option value="">Choose a product...</option>
              {myProducts.map(p => (
                <option key={p.id} value={p.id}>{p.name} - {p.category}</option>
              ))}
            </select>
          </div>

          {/* Message */}
          <div style={{ marginBottom: '20px' }}>
            <label style={{ display: 'block', fontWeight: '600', color: '#1f2937', marginBottom: '10px', fontSize: '15px' }}>
              💬 Message to Owner
            </label>
            <textarea
              required
              value={formData.message}
              onChange={(e) => setFormData({...formData, message: e.target.value})}
              placeholder="Tell them why you want to exchange..."
              rows="4"
              style={{
                width: '100%',
                padding: '14px 16px',
                border: '2px solid #e5e7eb',
                borderRadius: '12px',
                fontSize: '15px',
                background: '#f9fafb',
                outline: 'none',
                resize: 'vertical',
                minHeight: '100px',
                fontFamily: 'inherit',
                transition: 'all 0.3s ease'
              }}
            />
          </div>

          {/* Mobile Number */}
          <div style={{ marginBottom: '20px' }}>
            <label style={{ display: 'block', fontWeight: '600', color: '#1f2937', marginBottom: '10px', fontSize: '15px' }}>
              📱 Mobile Number
            </label>
            <input
              type="tel"
              required
              value={formData.mobile}
              onChange={(e) => setFormData({...formData, mobile: e.target.value})}
              placeholder="Your contact number"
              style={{
                width: '100%',
                padding: '14px 16px',
                border: '2px solid #e5e7eb',
                borderRadius: '12px',
                fontSize: '15px',
                background: '#f9fafb',
                outline: 'none',
                transition: 'all 0.3s ease'
              }}
            />
          </div>

          {/* Location */}
          <div style={{ marginBottom: '24px' }}>
            <label style={{ display: 'block', fontWeight: '600', color: '#1f2937', marginBottom: '10px', fontSize: '15px' }}>
              📍 Preferred Exchange Location
            </label>
            <input
              type="text"
              required
              value={formData.location}
              onChange={(e) => setFormData({...formData, location: e.target.value})}
              placeholder="Where would you like to meet?"
              style={{
                width: '100%',
                padding: '14px 16px',
                border: '2px solid #e5e7eb',
                borderRadius: '12px',
                fontSize: '15px',
                background: '#f9fafb',
                outline: 'none',
                transition: 'all 0.3s ease'
              }}
            />
          </div>

          {/* Submit Button */}
          <button 
            type="submit" 
            className="btn-primary"
            style={{ width: '100%', padding: '16px', fontSize: '16px', cursor: 'pointer' }}
          >
            🚀 Send Exchange Request
          </button>
        </form>
      </div>
      <Footer />
    </div>
  );
};

export default RequestForm;
