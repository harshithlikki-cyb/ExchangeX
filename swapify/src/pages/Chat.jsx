import { useParams, useNavigate } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import ChatBox from '../components/ChatBox';

const Chat = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { getChatById, getProductById, getUserById, sendMessage, chats } = useAppContext();

  const currentUserId = 1;

  // If no ID or chat not found, show chat list
  const chat = id ? getChatById(id) : null;

  if (!id || !chat) {
    return (
      <div style={{ minHeight: '100vh', background: 'linear-gradient(135deg, #eff6ff 0%, #f0fdf4 100%)' }}>
        <div style={{ maxWidth: '800px', margin: '0 auto', padding: '30px 20px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '24px' }}>
            <span style={{ fontSize: '32px' }}>💬</span>
            <h1 style={{ fontSize: '28px', fontWeight: 'bold', color: '#1f2937' }}>Messages</h1>
            <span style={{ 
              background: 'linear-gradient(135deg, #3b82f6, #10b981)', 
              color: 'white', 
              padding: '4px 12px', 
              borderRadius: '20px', 
              fontSize: '13px', 
              fontWeight: '600' 
            }}>
              {chats.length} conversations
            </span>
          </div>

          {chats.length === 0 ? (
            <div className="card animate-fadeIn" style={{ padding: '60px 20px', textAlign: 'center' }}>
              <span style={{ fontSize: '80px', display: 'block', marginBottom: '20px' }}>📭</span>
              <h2 style={{ fontSize: '24px', fontWeight: 'bold', color: '#1f2937', marginBottom: '12px' }}>No Messages Yet</h2>
              <p style={{ color: '#6b7280', marginBottom: '24px' }}>Start swapping to connect with other students!</p>
              <button 
                onClick={() => navigate('/')}
                className="btn-primary" 
                style={{ display: 'inline-block', cursor: 'pointer' }}
              >
                🛍️ Browse Products
              </button>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {chats.map((chatItem, index) => {
                const product = getProductById(chatItem.productId);
                const otherUserId = chatItem.requesterId === currentUserId ? chatItem.ownerId : chatItem.requesterId;
                const otherUser = getUserById(otherUserId);
                const lastMessage = chatItem.messages[chatItem.messages.length - 1];
                
                return (
                  <div 
                    key={chatItem.id}
                    onClick={() => navigate(`/chat/${chatItem.id}`)}
                    className={`card animate-slideUp stagger-${(index % 4) + 1}`}
                    style={{ 
                      padding: '20px', 
                      cursor: 'pointer', 
                      display: 'flex', 
                      alignItems: 'center', 
                      gap: '16px',
                      transition: 'all 0.3s ease'
                    }}
                  >
                    <div style={{ position: 'relative' }}>
                      <img 
                        src={otherUser?.profilePhoto || 'https://i.pravatar.cc/150'} 
                        alt={otherUser?.name}
                        style={{ 
                          width: '60px', 
                          height: '60px', 
                          borderRadius: '50%', 
                          objectFit: 'cover', 
                          border: '3px solid #3b82f6' 
                        }}
                      />
                      <div style={{
                        position: 'absolute',
                        bottom: '2px',
                        right: '2px',
                        width: '16px',
                        height: '16px',
                        background: '#10b981',
                        borderRadius: '50%',
                        border: '2px solid white'
                      }}></div>
                    </div>
                    
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                        <h3 style={{ fontWeight: 'bold', color: '#1f2937', fontSize: '16px' }}>
                          {otherUser?.name || 'User'}
                        </h3>
                        <span style={{ 
                          fontSize: '12px', 
                          color: '#6b7280',
                          background: '#f3f4f6',
                          padding: '2px 8px',
                          borderRadius: '10px'
                        }}>
                          {chatItem.messages.length} messages
                        </span>
                      </div>
                      
                      <p style={{ 
                        fontSize: '14px', 
                        color: '#4b5563', 
                        marginBottom: '4px',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '6px'
                      }}>
                        <span>📦</span>
                        <span style={{ fontWeight: '500' }}>{product?.name || 'Product'}</span>
                      </p>
                      
                      {lastMessage && (
                        <p style={{ 
                          fontSize: '13px', 
                          color: '#6b7280', 
                          whiteSpace: 'nowrap', 
                          overflow: 'hidden', 
                          textOverflow: 'ellipsis',
                          fontStyle: 'italic'
                        }}>
                          "{lastMessage.text}"
                        </p>
                      )}
                      
                      {lastMessage && (
                        <p style={{ 
                          fontSize: '11px', 
                          color: '#9ca3af',
                          marginTop: '4px'
                        }}>
                          {new Date(lastMessage.timestamp).toLocaleDateString()} at {new Date(lastMessage.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </p>
                      )}
                    </div>
                    
                    <div style={{ 
                      fontSize: '20px', 
                      color: '#3b82f6',
                      transition: 'transform 0.3s ease'
                    }}>
                      →
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    );
  }

  const product = getProductById(chat.productId);
  const otherUserId = chat.requesterId === currentUserId ? chat.ownerId : chat.requesterId;
  const otherUser = getUserById(otherUserId);

  const handleSendMessage = (text) => {
    sendMessage(id, currentUserId, text);
  };

  return (
    <div style={{ minHeight: '100vh', background: 'linear-gradient(135deg, #eff6ff 0%, #f0fdf4 100%)' }}>
      <div style={{ maxWidth: '800px', margin: '0 auto', padding: '20px' }}>
        {/* Back Button */}
        <button 
          onClick={() => navigate('/chat')}
          style={{ 
            display: 'inline-flex', 
            alignItems: 'center', 
            gap: '8px', 
            color: '#3b82f6', 
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            marginBottom: '20px', 
            fontWeight: '600',
            fontSize: '15px',
            padding: '8px 0'
          }}
        >
          ← Back to Messages
        </button>

        {/* Chat Header */}
        <div className="card animate-slideDown" style={{ padding: '20px', marginBottom: '16px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px', flexWrap: 'wrap' }}>
            <img 
              src={product?.image || 'https://via.placeholder.com/80'} 
              alt={product?.name}
              style={{ width: '70px', height: '70px', objectFit: 'cover', borderRadius: '12px' }}
            />
            <div style={{ flex: 1, minWidth: '150px' }}>
              <h3 style={{ fontWeight: 'bold', color: '#1f2937', marginBottom: '6px', fontSize: '18px' }}>
                {product?.name || 'Product'}
              </h3>
              <p style={{ fontSize: '14px', color: '#6b7280', marginBottom: '4px' }}>
                📦 {product?.category}
              </p>
              <p style={{ fontSize: '14px', color: '#6b7280' }}>
                📍 {product?.location}
              </p>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <img 
                src={otherUser?.profilePhoto || 'https://i.pravatar.cc/150'} 
                alt={otherUser?.name}
                style={{ width: '50px', height: '50px', borderRadius: '50%', objectFit: 'cover', border: '3px solid #10b981' }}
              />
              <div>
                <p style={{ fontWeight: 'bold', color: '#1f2937', fontSize: '16px' }}>{otherUser?.name || 'User'}</p>
                <p style={{ fontSize: '12px', color: '#6b7280' }}>{otherUser?.location}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Chat Box */}
        <ChatBox 
          chat={chat} 
          currentUserId={currentUserId}
          onSendMessage={handleSendMessage}
        />
      </div>
    </div>
  );
};

export default Chat;