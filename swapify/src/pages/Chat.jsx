import { useParams } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import ChatBox from '../components/ChatBox';

const Chat = () => {
  const { id } = useParams();
  const { getChatById, getProductById, getUserById, sendMessage } = useAppContext();

  const chat = getChatById(id);
  const currentUserId = 1; // Simulating current user

  if (!chat) {
    return (
      <div className="container mx-auto px-4 py-8">
        <p className="text-red-500">Chat not found</p>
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
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4 max-w-4xl">
        <h1 className="text-3xl font-bold mb-6">Chat</h1>

        {/* Product & User Info */}
        <div className="card p-6 mb-6">
          <div className="flex items-center space-x-4">
            <img 
              src={product.image} 
              alt={product.name}
              className="w-20 h-20 object-cover rounded"
            />
            <div className="flex-1">
              <h3 className="font-semibold text-lg">{product.name}</h3>
              <p className="text-gray-600">{product.category}</p>
            </div>
            <div className="flex items-center space-x-2">
              <img 
                src={otherUser.profilePhoto} 
                alt={otherUser.name}
                className="w-12 h-12 rounded-full"
              />
              <div>
                <p className="font-semibold">{otherUser.name}</p>
                <p className="text-sm text-gray-600">{otherUser.location}</p>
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
