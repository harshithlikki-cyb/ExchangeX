import React from 'react';
import { useAppContext } from '../context/AppContext';

const Filter = () => {
  const { locationFilter, setLocationFilter } = useAppContext();

  const locations = ['All', 'New York', 'Los Angeles', 'Chicago', 'San Francisco', 'Hyderabad'];

  return (
    <div className="card-glass" style={{ padding: '16px 20px', marginBottom: '24px' }}>
      <h3 style={{ fontWeight: 'bold', color: '#1f2937', marginBottom: '12px', display: 'flex', alignItems: 'center', gap: '8px', fontSize: '15px' }}>
        <span>🌍</span> Filter by Location
      </h3>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
        {locations.map(location => (
          <button
            key={location}
            onClick={() => setLocationFilter(location)}
            className={`filter-btn ${locationFilter === location ? 'active' : ''}`}
          >
            {location}
          </button>
        ))}
      </div>
    </div>
  );
};

export default Filter;
