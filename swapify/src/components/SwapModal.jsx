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
    setStep(3); // Success step
  };

  const nextStep = () => {
    if (step === 1 && formData.myProductId) {
      setStep(2);
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={e => e.stopPropagation()}>
        {step === 1 && (
          <div className="animate-fadeIn">
            <div className="modal-header">
              <h2 className="text-2xl font-bold text-gray-800">🔄 Request Swap</h2>
              <button className="modal-close" onClick={onClose}>×</button>
            </div>

            {/* Product Preview */}
            <div className="flex items-center gap-4 p-4 bg-gradient-to-r from-primary/10 to-purple-500/10 rounded-xl mb-6">
              <img 
                src={product.image} 
                alt={product.name}
                className="w-20 h-20 object-cover rounded-lg"
              />
              <div>
                <h3 className="font-bold text-gray-800">{product.name}</h3>
                <p className="text-sm text-gray-600">{product.category}</p>
                <p className="text-sm text-gray-500">Owner: {owner?.name}</p>
              </div>
            </div>

            {/* Select Product */}
            <div className="form-group">
              <label className="form-label">Select Your Product to Exchange</label>
              <select
                value={formData.myProductId}
                onChange={(e) => setFormData({...formData, myProductId: e.target.value})}
                className="form-select"
              >
                <option value="">Choose a product...</option>
                {myProducts.map(p => (
                  <option key={p.id} value={p.id}>{p.name} - {p.category}</option>
                ))}
              </select>
            </div>

            <button 
              onClick={nextStep}
              disabled={!formData.myProductId}
              className="btn-primary w-full disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Continue →
            </button>
          </div>
        )}

        {step === 2 && (
          <form onSubmit={handleSubmit} className="animate-fadeIn">
            <div className="modal-header">
              <button 
                type="button"
                onClick={() => setStep(1)} 
                className="text-gray-500 hover:text-gray-700"
              >
                ← Back
              </button>
              <h2 className="text-xl font-bold text-gray-800">Contact Details</h2>
              <button type="button" className="modal-close" onClick={onClose}>×</button>
            </div>

            <div className="form-group">
              <label className="form-label">📱 Mobile Number</label>
              <input
                type="tel"
                required
                value={formData.mobile}
                onChange={(e) => setFormData({...formData, mobile: e.target.value})}
                placeholder="Your contact number"
                className="form-input"
              />
            </div>

            <div className="form-group">
              <label className="form-label">📍 Preferred Exchange Location</label>
              <input
                type="text"
                required
                value={formData.location}
                onChange={(e) => setFormData({...formData, location: e.target.value})}
                placeholder="Where would you like to meet?"
                className="form-input"
              />
            </div>

            <div className="form-group">
              <label className="form-label">💬 Message to Owner</label>
              <textarea
                required
                value={formData.message}
                onChange={(e) => setFormData({...formData, message: e.target.value})}
                placeholder="Tell them why you want to exchange..."
                className="form-textarea"
              />
            </div>

            <button type="submit" className="btn-secondary w-full">
              🚀 Send Exchange Request
            </button>
          </form>
        )}

        {step === 3 && (
          <div className="animate-scaleIn text-center py-8">
            <div className="success-checkmark">
              <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h2 className="text-2xl font-bold text-gray-800 mb-2">Request Sent! 🎉</h2>
            <p className="text-gray-600 mb-6">The owner will review your request soon.</p>
            <button onClick={onClose} className="btn-primary">
              Continue Browsing
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default SwapModal;
