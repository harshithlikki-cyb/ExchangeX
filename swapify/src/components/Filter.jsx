import React, { useState } from 'react';
import { useAppContext } from '../context/AppContext';

const Filter = () => {
  const { locationFilter, setLocationFilter } = useAppContext();
  const [categoryFilter, setCategoryFilter] = useState('All');

  const locations = [
    'All', 
    'Ameerpet', 
    'Madhapur', 
    'Kukatpally', 
    'Gachibowli', 
    'Secunderabad', 
    'Banjara Hills', 
    'Jubilee Hills',
    'Kondapur'
  ];
  
  const categories = [
    'All', 
    'Electronics', 
    'Books', 
    'Fashion', 
    'Sports', 
    'Home', 
    'Art', 
    'Music', 
    'Tools', 
    'Games',
    'Stationery',
    'Bags'
  ];

  return (
    <div className="card-glass" style={{ padding: '20px', marginBottom: '28px' }}>
      {/* Location Filter */}
      <div style={{ marginBottom: '20px' }}>
        <h3 style={{ 
          fontWeight: 'bold', 
          color: '#1f2937', 
          marginBottom: '14px', 
          display: 'flex', 
          alignItems: 'center', 
          gap: '10px', 
          fontSize: '16px' 
        }}>
          <span>📍</span> Location in Hyderabad
        </h3>
        <div style={{ 
          display: 'flex', 
          flexWrap: 'wrap', 
          gap: '10px'
        }}>
          {locations.map(location => (
            <button
              key={location}
              onClick={() => setLocationFilter(location)}
              className={`filter-btn ${locationFilter === location ? 'active' : ''}`}
              style={{
                padding: '10px 18px',
                borderRadius: '25px',
                border: locationFilter === location ? 'none' : '2px solid #e5e7eb',
                background: locationFilter === location 
                  ? 'linear-gradient(135deg, #3b82f6, #10b981)' 
                  : 'white',
                color: locationFilter === location ? 'white' : '#6b7280',
                fontWeight: '600',
                fontSize: '13px',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                boxShadow: locationFilter === location 
                  ? '0 4px 15px rgba(59, 130, 246, 0.4)' 
                  : 'none'
              }}
            >
              {location}
            </button>
          ))}
        </div>
      </div>

      {/* Category Filter */}
      <div>
        <h3 style={{ 
          fontWeight: 'bold', 
          color: '#1f2937', 
          marginBottom: '14px', 
          display: 'flex', 
          alignItems: 'center', 
          gap: '10px', 
          fontSize: '16px' 
        }}>
          <span>🏷️</span> Categories
        </h3>
        <div style={{ 
          display: 'flex', 
          flexWrap: 'wrap', 
          gap: '10px',
          maxHeight: '120px',
          overflowY: 'auto'
        }}>
          {categories.map(category => (
            <button
              key={category}
              onClick={() => setCategoryFilter(category)}
              style={{
                padding: '10px 18px',
                borderRadius: '25px',
                border: categoryFilter === category ? 'none' : '2px solid #e5e7eb',
                background: categoryFilter === category 
                  ? 'linear-gradient(135deg, #f97316, #fb923c)' 
                  : 'white',
                color: categoryFilter === category ? 'white' : '#6b7280',
                fontWeight: '600',
                fontSize: '13px',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                boxShadow: categoryFilter === category 
                  ? '0 4px 15px rgba(249, 115, 22, 0.4)' 
                  : 'none'
              }}
            >
              {category}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Filter;
