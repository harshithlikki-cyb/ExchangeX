import { useState, useEffect } from 'react';
import { useAppContext } from '../context/AppContext';
import ProductCard from '../components/ProductCard';
import Filter from '../components/Filter';
import Footer from '../components/Footer';

const Home = () => {
  const { getAvailableProducts, getSwappedProducts } = useAppContext();
  const [userLocation, setUserLocation] = useState(null);
  const [sortedProducts, setSortedProducts] = useState([]);

  const availableProducts = getAvailableProducts();
  const swappedProducts = getSwappedProducts();

  useEffect(() => {
    setSortedProducts(availableProducts);
  }, [availableProducts]);

  const handleGetLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setUserLocation({
            lat: position.coords.latitude,
            lng: position.coords.longitude
          });
          // Sort products by distance (simulated)
          const sorted = [...availableProducts].sort((a, b) => a.distance - b.distance);
          setSortedProducts(sorted);
        },
        (error) => {
          alert('Unable to get location. Showing all products.');
          console.error(error);
        }
      );
    } else {
      alert('Geolocation is not supported by your browser.');
    }
  };

  const scrollToProducts = () => {
    const element = document.getElementById('products-section');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToHowItWorks = () => {
    const element = document.getElementById('how-it-works');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleGetStarted = () => {
    // Navigate to profile using window.location to avoid React Router issues
    window.location.href = '/profile/1';
  };

  return (
    <div style={{ minHeight: '100vh' }}>
      {/* Hero Section */}
      <div className="hero-gradient" style={{ color: 'white', padding: '80px 20px', textAlign: 'center', position: 'relative' }}>
        <div style={{ position: 'relative', zIndex: 10, maxWidth: '900px', margin: '0 auto' }}>
          <div className="animate-bounce" style={{ marginBottom: '24px' }}>
            <span style={{ fontSize: '60px' }}>🔄</span>
          </div>
          <h1 className="animate-slideUp" style={{ fontSize: 'clamp(32px, 6vw, 56px)', fontWeight: 'bold', marginBottom: '16px', lineHeight: 1.2 }}>
            Swap Smart, Live Sustainable
          </h1>
          <p className="animate-slideUp stagger-1" style={{ fontSize: 'clamp(18px, 3vw, 24px)', marginBottom: '12px', opacity: 0.95 }}>
            Your Campus Exchange Marketplace ✨
          </p>
          <p className="animate-slideUp stagger-2" style={{ fontSize: '15px', marginBottom: '32px', opacity: 0.85, maxWidth: '600px', margin: '0 auto 32px' }}>
            Connect with fellow students, exchange products you don't need for things you want. Save money, reduce waste, build community!
          </p>
          <div className="animate-slideUp stagger-3" style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <button onClick={scrollToProducts} className="btn-primary" style={{ fontSize: '16px', padding: '14px 32px' }}>
              🚀 Start Swapping Now
            </button>
            <button onClick={scrollToHowItWorks} className="btn-outline" style={{ fontSize: '16px', padding: '14px 32px' }}>
              📖 How It Works
            </button>
          </div>
        </div>

        {/* Floating Elements */}
        <div className="animate-float" style={{ position: 'absolute', top: '15%', left: '8%', fontSize: '40px', opacity: 0.2 }}>📦</div>
        <div className="animate-float" style={{ position: 'absolute', top: '25%', right: '12%', fontSize: '40px', opacity: 0.2, animationDelay: '1s' }}>🎁</div>
        <div className="animate-float" style={{ position: 'absolute', bottom: '15%', left: '15%', fontSize: '40px', opacity: 0.2, animationDelay: '2s' }}>💫</div>
        <div className="animate-float" style={{ position: 'absolute', bottom: '25%', right: '10%', fontSize: '40px', opacity: 0.2, animationDelay: '1.5s' }}>🌟</div>
      </div>

      {/* Stats Section */}
      <div style={{ maxWidth: '800px', margin: '-40px auto 0', padding: '0 20px', position: 'relative', zIndex: 20 }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '16px' }}>
          <div className="card-glass animate-slideUp" style={{ padding: '20px', textAlign: 'center' }}>
            <div style={{ fontSize: '28px', fontWeight: 'bold', background: 'linear-gradient(135deg, #3b82f6, #10b981)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>500+</div>
            <div style={{ fontSize: '13px', color: '#6b7280', marginTop: '4px' }}>Successful Swaps</div>
          </div>
          <div className="card-glass animate-slideUp stagger-1" style={{ padding: '20px', textAlign: 'center' }}>
            <div style={{ fontSize: '28px', fontWeight: 'bold', background: 'linear-gradient(135deg, #10b981, #f97316)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>200+</div>
            <div style={{ fontSize: '13px', color: '#6b7280', marginTop: '4px' }}>Active Students</div>
          </div>
          <div className="card-glass animate-slideUp stagger-2" style={{ padding: '20px', textAlign: 'center' }}>
            <div style={{ fontSize: '28px', fontWeight: 'bold', background: 'linear-gradient(135deg, #f97316, #3b82f6)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>45+</div>
            <div style={{ fontSize: '13px', color: '#6b7280', marginTop: '4px' }}>Product Categories</div>
          </div>
          <div className="card-glass animate-slideUp stagger-3" style={{ padding: '20px', textAlign: 'center' }}>
            <div style={{ fontSize: '28px', fontWeight: 'bold', background: 'linear-gradient(135deg, #3b82f6, #f97316)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>4.9⭐</div>
            <div style={{ fontSize: '13px', color: '#6b7280', marginTop: '4px' }}>Average Rating</div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div id="products-section" style={{ maxWidth: '1400px', margin: '0 auto', padding: '40px 20px', scrollMarginTop: '80px' }}>
        {/* Filter and Geolocation */}
        <div style={{ marginBottom: '30px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '16px', marginBottom: '20px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <span style={{ fontSize: '28px' }}>📍</span>
              <h2 style={{ fontSize: '24px', fontWeight: 'bold', color: '#1f2937' }}>
                {userLocation ? 'Nearby Products' : 'All Products'}
              </h2>
            </div>
            <button onClick={handleGetLocation} className="geo-btn">
              <span>📍</span>
              <span>{userLocation ? 'Location Enabled' : 'Find Nearby'}</span>
            </button>
          </div>
          <Filter />
        </div>

        {/* Available Products */}
        <section style={{ marginBottom: '60px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '24px' }}>
            <span style={{ fontSize: '28px' }}>🛍️</span>
            <h2 style={{ fontSize: '26px', fontWeight: 'bold', color: '#1f2937' }}>Available for Swap</h2>
            <span style={{ background: 'linear-gradient(135deg, #3b82f6, #10b981)', color: 'white', padding: '4px 12px', borderRadius: '20px', fontSize: '13px', fontWeight: '600' }}>
              {sortedProducts.length} items
            </span>
          </div>
          {sortedProducts.length === 0 ? (
            <div className="card" style={{ padding: '80px 20px', textAlign: 'center' }}>
              <span style={{ fontSize: '60px', display: 'block', marginBottom: '20px' }}>🔍</span>
              <h3 style={{ fontSize: '20px', fontWeight: 'bold', color: '#1f2937', marginBottom: '8px' }}>No products found</h3>
              <p style={{ color: '#6b7280' }}>Try adjusting your filters or check back later!</p>
            </div>
          ) : (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '20px' }}>
              {sortedProducts.map((product, index) => (
                <ProductCard key={product.id} product={product} index={index} showDistance={userLocation} />
              ))}
            </div>
          )}
        </section>

        {/* Recently Swapped with Reviews */}
        <section>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '24px' }}>
            <span style={{ fontSize: '28px' }}>✅</span>
            <h2 style={{ fontSize: '26px', fontWeight: 'bold', color: '#1f2937' }}>Recently Swapped</h2>
            <span style={{ background: 'linear-gradient(135deg, #10b981, #059669)', color: 'white', padding: '4px 12px', borderRadius: '20px', fontSize: '13px', fontWeight: '600' }}>
              Success Stories
            </span>
          </div>
          {swappedProducts.length === 0 ? (
            <div className="card" style={{ padding: '80px 20px', textAlign: 'center' }}>
              <span style={{ fontSize: '60px', display: 'block', marginBottom: '20px' }}>📭</span>
              <h3 style={{ fontSize: '20px', fontWeight: 'bold', color: '#1f2937', marginBottom: '8px' }}>No swaps yet</h3>
              <p style={{ color: '#6b7280' }}>Be the first to complete a swap!</p>
            </div>
          ) : (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '20px' }}>
              {swappedProducts.map((product, index) => (
                <ProductCard key={product.id} product={product} index={index} showReview={true} />
              ))}
            </div>
          )}
        </section>

        {/* How It Works */}
        <section id="how-it-works" style={{ marginTop: '80px', marginBottom: '60px', scrollMarginTop: '100px' }}>
          <h2 style={{ fontSize: '32px', fontWeight: 'bold', textAlign: 'center', marginBottom: '48px', color: '#1f2937' }}>
            How Swapify Works
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '32px' }}>
            <div className="card animate-slideUp" style={{ padding: '32px', textAlign: 'center' }}>
              <div style={{ fontSize: '48px', marginBottom: '16px' }}>📸</div>
              <h3 style={{ fontSize: '20px', fontWeight: 'bold', marginBottom: '12px', color: '#1f2937' }}>List Your Item</h3>
              <p style={{ color: '#6b7280', fontSize: '14px' }}>Upload photos and details of items you want to exchange</p>
            </div>
            <div className="card animate-slideUp stagger-1" style={{ padding: '32px', textAlign: 'center' }}>
              <div style={{ fontSize: '48px', marginBottom: '16px' }}>🔍</div>
              <h3 style={{ fontSize: '20px', fontWeight: 'bold', marginBottom: '12px', color: '#1f2937' }}>Find Matches</h3>
              <p style={{ color: '#6b7280', fontSize: '14px' }}>Browse nearby products and find what you need</p>
            </div>
            <div className="card animate-slideUp stagger-2" style={{ padding: '32px', textAlign: 'center' }}>
              <div style={{ fontSize: '48px', marginBottom: '16px' }}>💬</div>
              <h3 style={{ fontSize: '20px', fontWeight: 'bold', marginBottom: '12px', color: '#1f2937' }}>Connect & Chat</h3>
              <p style={{ color: '#6b7280', fontSize: '14px' }}>Message owners and arrange the exchange</p>
            </div>
            <div className="card animate-slideUp stagger-3" style={{ padding: '32px', textAlign: 'center' }}>
              <div style={{ fontSize: '48px', marginBottom: '16px' }}>🤝</div>
              <h3 style={{ fontSize: '20px', fontWeight: 'bold', marginBottom: '12px', color: '#1f2937' }}>Complete Swap</h3>
              <p style={{ color: '#6b7280', fontSize: '14px' }}>Meet up safely and exchange your items</p>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <div style={{ background: 'linear-gradient(135deg, #3b82f6, #10b981, #f97316)', padding: '60px 32px', textAlign: 'center', color: 'white', borderRadius: '24px', marginTop: '60px', position: 'relative', overflow: 'hidden' }}>
          <div style={{ position: 'relative', zIndex: 10 }}>
            <h2 style={{ fontSize: '32px', fontWeight: 'bold', marginBottom: '16px' }}>Ready to Start Swapping?</h2>
            <p style={{ opacity: 0.95, marginBottom: '28px', fontSize: '16px', maxWidth: '600px', margin: '0 auto 28px' }}>
              Join thousands of students exchanging products sustainably. Save money, reduce waste, and build community!
            </p>
            <button onClick={handleGetStarted} className="btn-outline" style={{ fontSize: '16px', padding: '14px 32px', background: 'white', color: '#3b82f6', border: 'none', cursor: 'pointer' }}>
              Get Started Free 🎉
            </button>
          </div>
          <div className="animate-float" style={{ position: 'absolute', top: '20px', left: '40px', fontSize: '40px', opacity: 0.2 }}>🎁</div>
          <div className="animate-float" style={{ position: 'absolute', bottom: '20px', right: '40px', fontSize: '40px', opacity: 0.2, animationDelay: '1s' }}>💫</div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Home;