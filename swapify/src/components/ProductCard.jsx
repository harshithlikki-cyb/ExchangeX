import React, { useState } from 'react';
import SwapModal from './SwapModal';

const ProductCard = ({ product, index = 0, showDistance = false, showReview = false }) => {
  const [showModal, setShowModal] = useState(false);

  return (
    <>
      <div className={`card animate-slideUp stagger-${(index % 4) + 1}`}>
        <div className="product-image-container">
          <img 
            src={product.image} 
            alt={product.name}
            style={{ width: '100%', height: '180px', objectFit: 'cover' }}
          />
          {showDistance && product.distance && (
            <div className="distance-badge">
              📍 {product.distance} km
            </div>
          )}
          <div className="product-image-overlay" style={{ display: 'flex', alignItems: 'flex-end', padding: '14px' }}>
            <span className={product.status === 'Available' ? 'badge-available' : 'badge-swapped'}>
              {product.status}
            </span>
          </div>
        </div>
        <div style={{ padding: '16px' }}>
          <h3 style={{ fontWeight: 'bold', fontSize: '16px', marginBottom: '10px', color: '#1f2937', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
            {product.name}
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', fontSize: '13px', color: '#6b7280', marginBottom: '14px' }}>
            <p style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span>📦</span> {product.category}
            </p>
            <p style={{ display: 'flex', alignItems: 'center', gap: '8px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
              <span>📍</span> {product.location}
            </p>
            <p style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span>✨</span> {product.condition}
            </p>
          </div>

          {/* Review Section */}
          {showReview && product.review && (
            <div className="review-card">
              <div className="review-stars">
                {'⭐'.repeat(product.review.rating)}
              </div>
              <p className="review-text">"{product.review.comment}"</p>
              <p className="review-author">- {product.review.reviewer}</p>
            </div>
          )}

          {product.status === 'Available' && (
            <button 
              onClick={() => setShowModal(true)}
              className="btn-primary"
              style={{ width: '100%', padding: '12px', fontSize: '14px', marginTop: showReview ? '12px' : '0' }}
            >
              🔄 Request Swap
            </button>
          )}
        </div>
      </div>

      {showModal && (
        <SwapModal 
          product={product} 
          onClose={() => setShowModal(false)} 
        />
      )}
    </>
  );
};

export default ProductCard;
