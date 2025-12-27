import React from 'react';
import { useAppContext } from '../context/AppContext';

const Requests = () => {
  const { requests, acceptRequest, rejectRequest } = useAppContext();

  return (
    <div className="min-h-screen py-8">
      <div className="container mx-auto px-4">
        <div className="flex items-center gap-3 mb-8 animate-slideDown">
          <span className="text-3xl">📋</span>
          <h1 className="text-3xl font-bold text-gray-800">Swap Requests</h1>
        </div>

        {requests.length === 0 ? (
          <div className="card p-16 text-center animate-fadeIn">
            <div className="text-8xl mb-6 animate-bounce">📭</div>
            <h2 className="text-2xl font-bold text-gray-800 mb-2">No Requests Yet</h2>
            <p className="text-gray-500 mb-6">Browse products and send exchange requests!</p>
            <a href="/" className="btn-primary inline-block">
              🛍️ Browse Products
            </a>
          </div>
        ) : (
          <div className="space-y-4">
            {requests.map((request, index) => (
              <div 
                key={request.id} 
                className={`card p-6 animate-slideUp stagger-${(index % 4) + 1}`}
                style={{animationFillMode: 'both'}}
              >
                <div className="flex flex-col md:flex-row justify-between items-start gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-3">
                      <span className="text-2xl">🔄</span>
                      <h3 className="text-xl font-bold text-gray-800">
                        Exchange Request #{request.id}
                      </h3>
                    </div>
                    <div className="flex items-center gap-2 mb-2">
                      <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
                        request.status === 'Pending' 
                          ? 'bg-yellow-100 text-yellow-700'
                          : request.status === 'Accepted'
                          ? 'bg-green-100 text-green-700'
                          : 'bg-red-100 text-red-700'
                      }`}>
                        {request.status === 'Pending' && '⏳'} 
                        {request.status === 'Accepted' && '✅'} 
                        {request.status === 'Rejected' && '❌'} 
                        {request.status}
                      </span>
                    </div>
                    <p className="text-gray-600">{request.message}</p>
                    {request.preferredLocation && (
                      <p className="text-sm text-gray-500 mt-2">
                        📍 Preferred Location: {request.preferredLocation}
                      </p>
                    )}
                  </div>
                  {request.status === 'Pending' && (
                    <div className="flex gap-3">
                      <button
                        onClick={() => acceptRequest(request.id)}
                        className="btn-secondary"
                      >
                        ✅ Accept
                      </button>
                      <button
                        onClick={() => rejectRequest(request.id)}
                        className="bg-red-500 text-white px-6 py-3 rounded-xl font-semibold hover:bg-red-600 transition shadow-lg"
                      >
                        ❌ Reject
                      </button>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Requests;
