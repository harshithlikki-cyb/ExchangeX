import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';

const RequestForm = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { getProductById, getUserById, getAvailableProducts, createRequest } = useAppContext();

  const product = getProductById(id);
  const owner = getUserById(product?.userId);
  const myProducts = getAvailableProducts().filter(p => p.userId === 1); // Simulating current user as ID 1

  const [formData, setFormData] = useState({
    myProductId: '',
    message: '',
    mobile: '',
    location: ''
  });

  const [showSuccess, setShowSuccess] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    
    const request = {
      productId: parseInt(id),
      requesterId: 1, // Simulating current user
      ownerId: product.userId,
      offeredProductId: parseInt(formData.myProductId),
      message: formData.message,
      mobile: formData.mobile,
      preferredLocation: formData.location
    };

    createRequest(request);
    setShowSuccess(true);
    
    setTimeout(() => {
      navigate('/');
    }, 2000);
  };

  if (!product) {
    return <div className="container mx-auto px-4 py-8">Product not found</div>;
  }

  if (showSuccess) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="card p-8 text-center">
          <div className="text-6xl mb-4">✅</div>
          <h2 className="text-2xl font-bold mb-2">Request Sent Successfully!</h2>
          <p className="text-gray-600">The owner will review your request soon.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4 max-w-2xl">
        <h1 className="text-3xl font-bold mb-6">Request Exchange</h1>

        {/* Product Info */}
        <div className="card p-6 mb-6">
          <div className="flex space-x-4">
            <img 
              src={product.image} 
              alt={product.name}
              className="w-24 h-24 object-cover rounded"
            />
            <div>
              <h3 className="font-semibold text-lg">{product.name}</h3>
              <p className="text-gray-600">{product.category}</p>
              <p className="text-gray-600">Owner: {owner?.name}</p>
            </div>
          </div>
        </div>

        {/* Request Form */}
        <form onSubmit={handleSubmit} className="card p-6 space-y-4">
          <div>
            <label className="block font-semibold mb-2">Select Your Product to Exchange</label>
            <select
              required
              value={formData.myProductId}
              onChange={(e) => setFormData({...formData, myProductId: e.target.value})}
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
            >
              <option value="">Choose a product...</option>
              {myProducts.map(p => (
                <option key={p.id} value={p.id}>{p.name} - {p.category}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block font-semibold mb-2">Message to Owner</label>
            <textarea
              required
              value={formData.message}
              onChange={(e) => setFormData({...formData, message: e.target.value})}
              placeholder="Tell them why you want to exchange..."
              rows="4"
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>

          <div>
            <label className="block font-semibold mb-2">Mobile Number</label>
            <input
              type="tel"
              required
              value={formData.mobile}
              onChange={(e) => setFormData({...formData, mobile: e.target.value})}
              placeholder="Your contact number"
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>

          <div>
            <label className="block font-semibold mb-2">Preferred Exchange Location</label>
            <input
              type="text"
              required
              value={formData.location}
              onChange={(e) => setFormData({...formData, location: e.target.value})}
              placeholder="Where would you like to meet?"
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>

          <button type="submit" className="btn-primary w-full">
            Send Exchange Request
          </button>
        </form>
      </div>
    </div>
  );
};

export default RequestForm;
