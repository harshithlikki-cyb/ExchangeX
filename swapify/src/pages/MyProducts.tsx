import React from 'react';
import { useAuth } from '../context/AuthContext';
import './MyProducts.css';

const MyProducts: React.FC = () => {
  const { user } = useAuth();

  // Mock products - will be replaced with Firebase data
  const products = [
    {
      id: 1,
      name: 'iPhone 12',
      category: 'Electronics',
      condition: 'Excellent',
      location: 'Dorm A',
      image: 'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=400&h=300&fit=crop',
      status: 'Available'
    }
  ];

  return (
    <div className="my-products-page">
      <div className="container">
        <div className="page-header">
          <h1 className="page-title">My Products</h1>
          <button className="add-product-btn">+ Add New Product</button>
        </div>

        {products.length > 0 ? (
          <div className="products-grid">
            {products.map((product) => (
              <div key={product.id} className="product-card">
                <img
                  src={product.image}
                  alt={product.name}
                  className="product-image"
                />
                <div className="product-content">
                  <h3 className="product-name">{product.name}</h3>
                  <div className="product-meta">
                    <span className="product-category">{product.category}</span>
                    <span className={`product-status status-${product.status.toLowerCase()}`}>
                      {product.status}
                    </span>
                  </div>
                  <p className="product-location">📍 {product.location}</p>
                  <p className="product-condition">Condition: {product.condition}</p>
                  <div className="product-actions">
                    <button className="btn-edit">Edit</button>
                    <button className="btn-delete">Delete</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <div className="empty-icon">📦</div>
            <h3 className="empty-title">No products yet</h3>
            <p className="empty-description">Start by adding your first product to swap!</p>
            <button className="add-first-btn">Add Your First Product</button>
          </div>
        )}
      </div>
    </div>
  );
};

export default MyProducts;