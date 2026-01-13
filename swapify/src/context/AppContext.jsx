import React, { createContext, useContext, useState } from 'react';
import { products as initialProducts } from '../data/products';
import { users } from '../data/users';
import { initialChats } from '../data/chats';

const AppContext = createContext();

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppContext must be used within AppProvider');
  }
  return context;
};

export const AppProvider = ({ children }) => {
  const [products, setProducts] = useState(initialProducts);
  const [requests, setRequests] = useState([]);
  const [chats, setChats] = useState(initialChats);
  const [locationFilter, setLocationFilter] = useState('All');

  // Get filtered products based on location
  const getFilteredProducts = () => {
    if (locationFilter === 'All') return products;
    return products.filter(p => p.location && p.location.includes(locationFilter));
  };

  // Get available products
  const getAvailableProducts = () => {
    return getFilteredProducts().filter(p => p.status === 'Available');
  };

  // Get swapped products
  const getSwappedProducts = () => {
    return getFilteredProducts().filter(p => p.status === 'Swapped');
  };

  // Get product by ID
  const getProductById = (id) => {
    return products.find(p => p.id === parseInt(id));
  };

  // Get user by ID
  const getUserById = (id) => {
    return users.find(u => u.id === parseInt(id));
  };

  // Get user's products
  const getUserProducts = (userId) => {
    return products.filter(p => p.userId === parseInt(userId));
  };

  // Create exchange request
  const createRequest = (requestData) => {
    const newRequest = {
      id: requests.length + 1,
      ...requestData,
      status: 'Pending',
      createdAt: new Date()
    };
    setRequests([...requests, newRequest]);
    return newRequest;
  };

  // Accept request
  const acceptRequest = (requestId) => {
    setRequests(requests.map(req => 
      req.id === requestId ? { ...req, status: 'Accepted' } : req
    ));
    
    // Create chat for accepted request
    const request = requests.find(r => r.id === requestId);
    if (request) {
      const newChat = {
        id: chats.length + 1,
        requestId: request.id,
        productId: request.productId,
        requesterId: request.requesterId,
        ownerId: request.ownerId,
        messages: []
      };
      setChats([...chats, newChat]);
    }
  };

  // Reject request
  const rejectRequest = (requestId) => {
    setRequests(requests.map(req => 
      req.id === requestId ? { ...req, status: 'Rejected' } : req
    ));
  };

  // Approve request (alias for accept)
  const approveRequest = (requestId) => {
    acceptRequest(requestId);
  };

  // Send message
  const sendMessage = (chatId, senderId, text) => {
    setChats(chats.map(chat => {
      if (chat.id === parseInt(chatId)) {
        return {
          ...chat,
          messages: [
            ...chat.messages,
            {
              id: chat.messages.length + 1,
              senderId,
              text,
              timestamp: new Date()
            }
          ]
        };
      }
      return chat;
    }));
  };

  // Get chat by ID
  const getChatById = (id) => {
    return chats.find(c => c.id === parseInt(id));
  };

  // Get user's chats
  const getUserChats = (userId) => {
    return chats.filter(c => c.requesterId === userId || c.ownerId === userId);
  };

  const value = {
    products,
    users,
    requests,
    chats,
    locationFilter,
    setLocationFilter,
    getFilteredProducts,
    getAvailableProducts,
    getSwappedProducts,
    getProductById,
    getUserById,
    getUserProducts,
    createRequest,
    acceptRequest,
    rejectRequest,
    approveRequest,
    sendMessage,
    getChatById,
    getUserChats
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};
