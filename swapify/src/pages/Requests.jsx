import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import Footer from '../components/Footer';

const Requests = () => {
  const navigate = useNavigate();
  const { requests, acceptRequest, rejectRequest, getProductById, getUserById } = useAppContext();

  return (
    <div style={{ minHeight: '100vh', background: 'linear-gradient(135deg, #eff6ff 0%, #f0fdf4 100%)' }}>
      <div style={{ maxWidth: '900px', margin: '0 auto', padding: '30px 20px' }}>
        {/* Header */}
        <div className="animate-slideDown" style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '28px' }}>
          <span style={{ fontSize: '32px' }}>📋</span>
          <h1 style={{ fontSize: '28px', fontWeight: 'bold', color: '#1f2937' }}>Swap Requests</h1>
        </div>

        {requests.length === 0 ? (
          <div className="card animate-fadeIn" style={{ padding: '60px 20px', textAlign: 'center' }}>
            <span style={{ fontSize: '80px', display: 'block', marginBottom: '20px' }}>📭</span>
            <h2 style={{ fontSize: '24px', fontWeight: 'bold', color: '#1f2937', marginBottom: '12px' }}>No Requests Yet</h2>
            <p style={{ color: '#6b7280', marginBottom: '24px' }}>Browse products and send exchange requests!</p>
            <Link to="/" className="btn-primary" style={{ display: 'inline-block' }}>
              🛍️ Browse Products
            </Link>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {requests.map((request, index) => {
              const product = getProductById(request.productId);
              const offeredProduct = getProductById(request.offeredProductId);
              const requester = getUserById(request.requesterId);
              
              return (
                <div 
                  key={request.id} 
                  className={`card animate-slideUp stagger-${(index % 4) + 1}`}
                  style={{ padding: '20px', animationFillMode: 'both' }}
                >
                  {/* Request Header */}
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px', flexWrap: 'wrap', gap: '12px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                      <span style={{ fontSize: '24px' }}>🔄</span>
                      <h3 style={{ fontSize: '18px', fontWeight: 'bold', color: '#1f2937' }}>
                        Request #{request.id}
                      </h3>
                    </div>
                    <span style={{
                      padding: '6px 14px',
                      borderRadius: '20px',
                      fontSize: '13px',
                      fontWeight: '600',
                      background: request.status === 'Pending' 
                        ? 'linear-gradient(135deg, #fef3c7, #fde68a)'
                        : request.status === 'Accepted'
                        ? 'linear-gradient(135deg, #d1fae5, #a7f3d0)'
                        : 'linear-gradient(135deg, #fee2e2, #fecaca)',
                      color: request.status === 'Pending' 
                        ? '#92400e'
                        : request.status === 'Accepted'
                        ? '#065f46'
                        : '#991b1b'
                    }}>
                      {request.status === 'Pending' && '⏳'} 
                      {request.status === 'Accepted' && '✅'} 
                      {request.status === 'Rejected' && '❌'} 
                      {request.status}
                    </span>
                  </div>

                  {/* Products Exchange Visual */}
                  <div style={{ 
                    display: 'grid', 
                    gridTemplateColumns: '1fr auto 1fr', 
                    gap: '16px', 
                    alignItems: 'center',
                    padding: '16px',
                    background: 'linear-gradient(135deg, rgba(59, 130, 246, 0.05), rgba(16, 185, 129, 0.05))',
                    borderRadius: '12px',
                    marginBottom: '16px'
                  }}>
                    {/* Requested Product */}
                    <div style={{ textAlign: 'center' }}>
                      <img 
                        src={product?.image || 'https://via.placeholder.com/80'} 
                        alt={product?.name}
                        style={{ width: '70px', height: '70px', objectFit: 'cover', borderRadius: '10px', margin: '0 auto 8px' }}
                      />
                      <p style={{ fontSize: '13px', fontWeight: '600', color: '#1f2937' }}>{product?.name || 'Product'}</p>
                      <p style={{ fontSize: '11px', color: '#6b7280' }}>Requested</p>
                    </div>

                    {/* Swap Icon */}
                    <div style={{ fontSize: '28px' }}>⇄</div>

                    {/* Offered Product */}
                    <div style={{ textAlign: 'center' }}>
                      <img 
                        src={offeredProduct?.image || 'https://via.placeholder.com/80'} 
                        alt={offeredProduct?.name}
                        style={{ width: '70px', height: '70px', objectFit: 'cover', borderRadius: '10px', margin: '0 auto 8px' }}
                      />
                      <p style={{ fontSize: '13px', fontWeight: '600', color: '#1f2937' }}>{offeredProduct?.name || 'Your Product'}</p>
                      <p style={{ fontSize: '11px', color: '#6b7280' }}>Offered</p>
                    </div>
                  </div>

                  {/* Requester Info */}
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
                    <img 
                      src={requester?.profilePhoto || 'https://i.pravatar.cc/150'} 
                      alt={requester?.name}
                      style={{ width: '40px', height: '40px', borderRadius: '50%', objectFit: 'cover' }}
                    />
                    <div>
                      <p style={{ fontWeight: '600', color: '#1f2937', fontSize: '14px' }}>{requester?.name || 'User'}</p>
                      <p style={{ fontSize: '12px', color: '#6b7280' }}>{requester?.location}</p>
                    </div>
                  </div>

                  {/* Message */}
                  {request.message && (
                    <div style={{ 
                      padding: '12px 16px', 
                      background: '#f9fafb', 
                      borderRadius: '10px', 
                      marginBottom: '12px',
                      borderLeft: '4px solid #3b82f6'
                    }}>
                      <p style={{ fontSize: '14px', color: '#4b5563', fontStyle: 'italic' }}>"{request.message}"</p>
                    </div>
                  )}

                  {/* Contact & Location */}
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '16px', fontSize: '13px', color: '#6b7280', marginBottom: '16px' }}>
                    {request.mobile && (
                      <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                        📱 {request.mobile}
                      </span>
                    )}
                    {request.preferredLocation && (
                      <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                        📍 {request.preferredLocation}
                      </span>
                    )}
                  </div>

                  {/* Action Buttons */}
                  {request.status === 'Pending' && (
                    <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                      <button
                        onClick={() => acceptRequest(request.id)}
                        className="btn-secondary"
                        style={{ flex: 1, minWidth: '120px', padding: '12px', cursor: 'pointer' }}
                      >
                        ✅ Accept
                      </button>
                      <button
                        onClick={() => rejectRequest(request.id)}
                        style={{ 
                          flex: 1,
                          minWidth: '120px',
                          padding: '12px',
                          background: 'linear-gradient(135deg, #ef4444, #dc2626)',
                          color: 'white',
                          border: 'none',
                          borderRadius: '12px',
                          fontWeight: '600',
                          cursor: 'pointer',
                          boxShadow: '0 4px 15px rgba(239, 68, 68, 0.4)',
                          transition: 'all 0.3s ease'
                        }}
                      >
                        ❌ Reject
                      </button>
                    </div>
                  )}

                  {request.status === 'Accepted' && (
                    <button
                      onClick={() => navigate('/chat/1')}
                      className="btn-primary"
                      style={{ width: '100%', padding: '12px', cursor: 'pointer' }}
                    >
                      💬 Start Chat
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
      <Footer />
    </div>
  );
};

export default Requests;
