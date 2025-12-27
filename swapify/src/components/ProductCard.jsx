import React, { useState } from 'react';
import SwapModal from './SwapModal';

const ProductCard = ({ product, index = 0 }) => {
  const [showModal, setShowModal] = useState(false);

  return (
    <>
      <div className={`card animate-slideUp stagger-${(index % 4) + 1}`}>
        <div className="product-image-container">
          <img 
            src={product.image} 
            alt={product.name}
            style={{ width: '100%', height: '160px', objectFit: 'cover' }}
          />
          <div className="product-image-overlay" style={{ display: 'flex', alignItems: 'flex-end', padding: '12px' }}>
            <span className={product.status === 'Available' ? 'badge-available' : 'badge-swapped'}>
              {product.status}
            </span>
          </div>
        </div>
        <div style={{ padding: '14px' }}>
          <h3 style={{ fontWeight: 'bold', fontSize: '15px', marginBottom: '8px', color: '#1f2937', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
            {product.name}
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', fontSize: '13px', color: '#6b7280', marginBottom: '12px' }}>
            <p style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <span>📦</span> {product.category}
            </p>
            <p style={{ display: 'flex', alignItems: 'center', gap: '6px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
              <span>📍</span> {product.location}
            </p>
            <p style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <span>✨</span> {product.condition}
            </p>
          </div>
          {product.status === 'Available' && (
            <button 
              onClick={() => setShowModal(true)}
              className="btn-primary"
              style={{ width: '100%', padding: '10px', fontSize: '13px' }}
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
