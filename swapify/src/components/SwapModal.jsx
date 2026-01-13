  import React, { useState } from 'react';
import { useAppContext } from '../context/AppContext';

const SwapModal = ({ product, onClose }) => {
  const { getUserById, getAvailableProducts, createRequest } = useAppContext();
  const owner = getUserById(product?.userId);
  const myProducts = getAvailableProducts().filter(p => p.userId === 1);

  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    myProductId: '',
    message: '',
    mobile: '',
    location: ''
  });
  
  const handleSubmit = (e) => {
    e.preventDefault();
    
    const request = {
      productId: product.id,
      requesterId: 1,
      ownerId: product.userId,
      offeredProductId: parseInt(formData.myProductId),
      message: formData.message,
      mobile: formData.mobile,
      preferredLocation: formData.location
    };

    createRequest(request);
    setStep(3);
  };

  const nextStep = () => {
    if (step === 1 && formData.myProductId) {
      setStep(2);
    }
  };

  const selectedProduct = myProducts.find(p => p.id === parseInt(formData.myProductId));

  return (
    <div 
      onClick={onClose}
      style={{
        position: 'fixed',
        inset: 0,
        background: 'rgba(0, 0, 0, 0.6)',
        backdropFilter: 'blur(8px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 2000,
        padding: '16px'
      }}
    >
      <div 
        onClick={e => e.stopPropagation()}
        className="animate-scaleIn"
        style={{
          background: 'white',
          borderRadius: '24px',
          padding: '24px',
          width: '100%',
          maxWidth: '450px',
          maxHeight: '90vh',
          overflowY: 'auto',
          boxShadow: '0 25px 60px rgba(0, 0, 0, 0.3)'
        }}
      >
        {/* Step 1: Select Product */}
        {step === 1 && (
          <div>
            {/* Header */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
              <h2 style={{ fontSize: '22px', fontWeight: 'bold', color: '#1f2937', display: 'flex', alignItems: 'center', gap: '8px' }}>
                🔄 Request Swap
              </h2>
              <button 
                onClick={onClose}
                style={{
                  width: '36px',
                  height: '36px',
                  borderRadius: '50%',
                  background: '#f3f4f6',
                  border: 'none',
                  cursor: 'pointer',
                  fontSize: '20px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  transition: 'all 0.3s ease'
                }}
              >
                ×
              </button>
            </div>

            {/* Product Preview */}
            <div style={{ 
              display: 'flex', 
              alignItems: 'center', 
              gap: '14px', 
              padding: '16px',
              background: 'linear-gradient(135deg, rgba(59, 130, 246, 0.1), rgba(16, 185, 129, 0.1))',
              borderRadius: '16px',
              marginBottom: '20px'
            }}>
              <img 
                src={product.image} 
                alt={product.name}
                style={{ width: '70px', height: '70px', objectFit: 'cover', borderRadius: '12px' }}
              />
              <div style={{ flex: 1, minWidth: 0 }}>
                <h3 style={{ fontWeight: 'bold', color: '#1f2937', marginBottom: '4px', fontSize: '16px' }}>{product.name}</h3>
                <p style={{ fontSize: '13px', color: '#6b7280' }}>{product.category}</p>
                <p style={{ fontSize: '13px', color: '#6b7280' }}>Owner: {owner?.name}</p>
              </div>
            </div>

            {/* Select Product */}
            <div style={{ marginBottom: '20px' }}>
              <label style={{ display: 'block', fontWeight: '600', color: '#1f2937', marginBottom: '10px', fontSize: '14px' }}>
                🎁 Select Your Product to Exchange
              </label>
              <select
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
                  cursor: 'pointer'
                }}
              >
                <option value="">Choose a product...</option>
                {myProducts.map(p => (
                  <option key={p.id} value={p.id}>{p.name} - {p.category}</option>
                ))}
              </select>
            </div>

            {/* Selected Product Preview */}
            {selectedProduct && (
              <div style={{ 
                display: 'flex', 
                alignItems: 'center', 
                gap: '12px', 
                padding: '12px',
                background: '#f0fdf4',
                borderRadius: '12px',
                marginBottom: '20px',
                border: '2px solid #10b981'
              }}>
                <img 
                  src={selectedProduct.image} 
                  alt={selectedProduct.name}
                  style={{ width: '50px', height: '50px', objectFit: 'cover', borderRadius: '8px' }}
                />
                <div>
                  <p style={{ fontWeight: '600', color: '#1f2937', fontSize: '14px' }}>{selectedProduct.name}</p>
                  <p style={{ fontSize: '12px', color: '#6b7280' }}>Your offer</p>
                </div>
              </div>
            )}

            <button 
              onClick={nextStep}
              disabled={!formData.myProductId}
              className="btn-primary"
              style={{ 
                width: '100%', 
                padding: '14px',
                opacity: formData.myProductId ? 1 : 0.5,
                cursor: formData.myProductId ? 'pointer' : 'not-allowed'
              }}
            >
              Continue →
            </button>
          </div>
        )}

        {/* Step 2: Contact Details */}
        {step === 2 && (
          <form onSubmit={handleSubmit}>
            {/* Header */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
              <button 
                type="button"
                onClick={() => setStep(1)} 
                style={{ background: 'none', border: 'none', color: '#3b82f6', fontWeight: '600', cursor: 'pointer', fontSize: '14px' }}
              >
                ← Back
              </button>
              <h2 style={{ fontSize: '18px', fontWeight: 'bold', color: '#1f2937' }}>Contact Details</h2>
              <button 
                type="button"
                onClick={onClose}
                style={{
                  width: '36px',
                  height: '36px',
                  borderRadius: '50%',
                  background: '#f3f4f6',
                  border: 'none',
                  cursor: 'pointer',
                  fontSize: '20px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}
              >
                ×
              </button>
            </div>

            {/* Mobile Number */}
            <div style={{ marginBottom: '18px' }}>
              <label style={{ display: 'block', fontWeight: '600', color: '#1f2937', marginBottom: '8px', fontSize: '14px' }}>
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
                  outline: 'none'
                }}
              />
            </div>

            {/* Location */}
            <div style={{ marginBottom: '18px' }}>
              <label style={{ display: 'block', fontWeight: '600', color: '#1f2937', marginBottom: '8px', fontSize: '14px' }}>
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
                  outline: 'none'
                }}
              />
            </div>

            {/* Message */}
            <div style={{ marginBottom: '20px' }}>
              <label style={{ display: 'block', fontWeight: '600', color: '#1f2937', marginBottom: '8px', fontSize: '14px' }}>
                💬 Message to Owner
              </label>
              <textarea
                required
                value={formData.message}
                onChange={(e) => setFormData({...formData, message: e.target.value})}
                placeholder="Tell them why you want to exchange..."
                rows="3"
                style={{
                  width: '100%',
                  padding: '14px 16px',
                  border: '2px solid #e5e7eb',
                  borderRadius: '12px',
                  fontSize: '15px',
                  background: '#f9fafb',
                  outline: 'none',
                  resize: 'vertical',
                  minHeight: '80px',
                  fontFamily: 'inherit'
                }}
              />
            </div>

            <button 
              type="submit" 
              className="btn-secondary"
              style={{ width: '100%', padding: '14px', cursor: 'pointer' }}
            >
              🚀 Send Exchange Request
            </button>
          </form>
        )}

        {/* Step 3: Success */}
        {step === 3 && (
          <div style={{ textAlign: 'center', padding: '30px 10px' }}>
            <div className="success-checkmark">
              <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h2 style={{ fontSize: '24px', fontWeight: 'bold', color: '#1f2937', marginBottom: '10px' }}>Request Sent! 🎉</h2>
            <p style={{ color: '#6b7280', marginBottom: '24px' }}>The owner will review your request soon.</p>
            <button 
              onClick={onClose} 
              className="btn-primary"
              style={{ padding: '14px 32px', cursor: 'pointer' }}
            >
              Continue Browsing
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default SwapModal;
