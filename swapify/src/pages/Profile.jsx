import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';

const Profile = () => {
  const { id } = useParams();
  const { getUserById, getUserProducts } = useAppContext();

  const user = getUserById(id);
  const userProducts = getUserProducts(id);

  if (!user) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="card p-12 text-center">
          <span className="text-6xl mb-4 block">😕</span>
          <p className="text-red-500 text-lg">User not found</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-8">
      <div className="container mx-auto px-4">
        {/* Profile Card */}
        <div className="card p-8 mb-8 animate-slideDown">
          <div className="flex flex-col md:flex-row items-center md:items-start gap-6">
            <div className="relative">
              <img 
                src={user.profilePhoto} 
                alt={user.name}
                className="w-32 h-32 rounded-full object-cover border-4 border-primary shadow-lg"
              />
              <div className="absolute -bottom-2 -right-2 bg-green-500 w-8 h-8 rounded-full flex items-center justify-center text-white text-sm border-4 border-white">
                ✓
              </div>
            </div>
            <div className="text-center md:text-left flex-1">
              <h1 className="text-3xl font-bold text-gray-800 mb-2">{user.name}</h1>
              <p className="text-gray-600 flex items-center justify-center md:justify-start gap-2 mb-2">
                <span className="text-primary">📍</span> {user.location}
              </p>
              <p className="text-gray-600 flex items-center justify-center md:justify-start gap-2 mb-4">
                <span className="text-primary">🎓</span> {user.education}
              </p>
              <p className="text-gray-700 max-w-xl">{user.bio}</p>
              
              <div className="flex flex-wrap gap-4 mt-6 justify-center md:justify-start">
                <div className="bg-primary/10 px-4 py-2 rounded-xl">
                  <span className="font-bold text-primary">{userProducts.length}</span>
                  <span className="text-gray-600 ml-1">Products</span>
                </div>
                <div className="bg-secondary/10 px-4 py-2 rounded-xl">
                  <span className="font-bold text-secondary">12</span>
                  <span className="text-gray-600 ml-1">Swaps</span>
                </div>
                <div className="bg-accent/10 px-4 py-2 rounded-xl">
                  <span className="font-bold text-accent">4.9</span>
                  <span className="text-gray-600 ml-1">Rating ⭐</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Products Section */}
        <div className="animate-slideUp">
          <div className="flex items-center gap-3 mb-6">
            <span className="text-2xl">📦</span>
            <h2 className="text-2xl font-bold text-gray-800">Products Ready to Exchange</h2>
          </div>
          
          {userProducts.length === 0 ? (
            <div className="card p-12 text-center">
              <span className="text-6xl mb-4 block">📭</span>
              <p className="text-gray-500">No products available</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {userProducts.map((product, index) => (
                <div 
                  key={product.id} 
                  className={`card animate-slideUp stagger-${(index % 4) + 1}`}
                  style={{animationFillMode: 'both'}}
                >
                  <div className="product-image-container">
                    <img 
                      src={product.image} 
                      alt={product.name}
                      className="w-full h-48 object-cover"
                    />
                    <div className="product-image-overlay flex items-end p-4">
                      <span className={product.status === 'Available' ? 'badge-available' : 'badge-swapped'}>
                        {product.status}
                      </span>
                    </div>
                  </div>
                  <div className="p-5">
                    <h3 className="font-bold text-lg mb-2 text-gray-800">{product.name}</h3>
                    <div className="space-y-2 text-sm text-gray-600 mb-4">
                      <p className="flex items-center gap-2">
                        <span className="text-primary">📦</span> {product.category}
                      </p>
                      <p className="flex items-center gap-2">
                        <span className="text-primary">✨</span> {product.condition}
                      </p>
                    </div>
                    {product.status === 'Available' && (
                      <Link 
                        to={`/request/${product.id}`}
                        className="btn-primary w-full text-center block"
                      >
                        🔄 Request Exchange
                      </Link>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Profile;
