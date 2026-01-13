import React, { useState, useRef, useEffect } from 'react';

const ChatBox = ({ chat, currentUserId, onSendMessage }) => {
  const [message, setMessage] = useState('');
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [chat.messages]);

  const handleSend = (e) => {
    e.preventDefault();
    if (message.trim()) {
      onSendMessage(message);
      setMessage('');
    }
  };

  return (
    <div className="card animate-slideUp" style={{ 
      display: 'flex', 
      flexDirection: 'column', 
      height: 'calc(100vh - 280px)',
      minHeight: '400px',
      maxHeight: '600px'
    }}>
      {/* Messages Container */}
      <div style={{ 
        flex: 1, 
        overflowY: 'auto', 
        padding: '20px',
        display: 'flex',
        flexDirection: 'column',
        gap: '12px'
      }}>
        {chat.messages.length === 0 ? (
          <div style={{ 
            flex: 1, 
            display: 'flex', 
            flexDirection: 'column', 
            alignItems: 'center', 
            justifyContent: 'center',
            textAlign: 'center',
            padding: '40px 20px'
          }}>
            <span style={{ fontSize: '60px', marginBottom: '16px' }}>💬</span>
            <h3 style={{ fontSize: '18px', fontWeight: 'bold', color: '#1f2937', marginBottom: '8px' }}>
              Start the Conversation!
            </h3>
            <p style={{ color: '#6b7280', fontSize: '14px' }}>
              Say hello and discuss the swap details
            </p>
          </div>
        ) : (
          <>
            {chat.messages.map((msg, index) => (
              <div
                key={msg.id || index}
                style={{
                  display: 'flex',
                  justifyContent: msg.senderId === currentUserId ? 'flex-end' : 'flex-start'
                }}
              >
                <div
                  style={{
                    maxWidth: '75%',
                    padding: '12px 16px',
                    borderRadius: msg.senderId === currentUserId 
                      ? '18px 18px 4px 18px' 
                      : '18px 18px 18px 4px',
                    background: msg.senderId === currentUserId
                      ? 'linear-gradient(135deg, #3b82f6, #10b981)'
                      : '#f3f4f6',
                    color: msg.senderId === currentUserId ? 'white' : '#1f2937',
                    boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
                  }}
                >
                  <p style={{ fontSize: '15px', lineHeight: 1.5, wordBreak: 'break-word' }}>{msg.text}</p>
                  <p style={{ 
                    fontSize: '11px', 
                    marginTop: '6px', 
                    opacity: 0.7,
                    textAlign: 'right'
                  }}>
                    {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </p>
                </div>
              </div>
            ))}
            <div ref={messagesEndRef} />
          </>
        )}
      </div>
      
      {/* Message Input */}
      <form 
        onSubmit={handleSend} 
        style={{ 
          padding: '16px 20px',
          borderTop: '1px solid #e5e7eb',
          display: 'flex',
          gap: '12px',
          alignItems: 'center',
          background: '#f9fafb',
          borderRadius: '0 0 20px 20px'
        }}
      >
        <input
          type="text"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Type a message..."
          style={{
            flex: 1,
            padding: '14px 18px',
            border: '2px solid #e5e7eb',
            borderRadius: '25px',
            fontSize: '15px',
            outline: 'none',
            transition: 'all 0.3s ease',
            background: 'white'
          }}
          onFocus={(e) => e.target.style.borderColor = '#3b82f6'}
          onBlur={(e) => e.target.style.borderColor = '#e5e7eb'}
        />
        <button 
          type="submit" 
          className="btn-primary"
          style={{ 
            padding: '14px 24px',
            borderRadius: '25px',
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            whiteSpace: 'nowrap'
          }}
        >
          <span>Send</span>
          <span>📤</span>
        </button>
      </form>
    </div>
  );
};

export default ChatBox;
