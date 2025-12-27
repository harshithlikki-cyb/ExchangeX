import React from 'react';
import { useAppContext } from '../context/AppContext';
import ProductCard from '../components/ProductCard';
import Filter from '../components/Filter';

const Home = () => {
  const { getAvailableProducts, getSwappedProducts } = useAppContext();

  const availableProducts = getAvailableProducts();
  const swappedProducts = getSwappedProducts();

  return (
    <div style={{ minHeight: '100vh' }}>
      {/* Hero Section */}
      <div className="hero-gradient" style={{ color: 'white', padding: '60px 20px', textAlign: 'center', position: 'relative' }}>
        <div style={{ position: 'relative', zIndex: 10, maxWidth: '800px', margin: '0 auto' }}>
          <div className="animate-bounce" style={{ marginBottom: '20px' }}>
            <span style={{ fontSize: '50px' }}>🔄</span>
          </div>
          <h1 className="animate-slideUp" style={{ fontSize: 'clamp(28px, 5vw, 48px)', fontWeight: 'bold', marginBottom: '12px' }}>
            Swap What You Have
          </h1>
          <p className="animate-slideUp stagger-1" style={{ fontSize: 'clamp(16px, 3vw, 22px)', marginBottom: '8px', opacity: 0.9 }}>
            Get What You Need ✨
          </p>
          <p className="animate-slideUp stagger-2" style={{ fontSize: '14px', marginBottom: '24px', opacity: 0.8, maxWidth: '500px', margin: '0 auto 24px' }}>
            Join the sustainable exchange community. Trade products, reduce waste, save money!
          </p>
          <div className="animate-slideUp stagger-3" style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <button style={{ background: 'white', color: '#6366f1', padding: '12px 24px', borderRadius: '10px', fontWeight: 'bold', border: 'none', cursor: 'pointer', fontSize: '14px' }}>
              🚀 Start Swapping
            </button>
            <button className="btn-outline">
              Learn More
            </button>
          </div>
        </div>

        {/* Floating Elements */}
        <div className="animate-float" style={{ position: 'absolute', top: '20%', left: '10%', fontSize: '30px', opacity: 0.3 }}>📦</div>
        <div className="animate-float" style={{ position: 'absolute', top: '30%', right: '15%', fontSize: '30px', opacity: 0.3, animationDelay: '1s' }}>🎁</div>
        <div className="animate-float" style={{ position: 'absolute', bottom: '20%', left: '20%', fontSize: '30px', opacity: 0.3, animationDelay: '2s' }}>💫</div>
      </div>

      {/* Stats Section */}
      <div style={{ maxWidth: '600px', margin: '-30px auto 0', padding: '0 20px', position: 'relative', zIndex: 20 }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '12px' }}>
          <div className="card-glass animate-slideUp" style={{ padding: '16px', textAlign: 'center' }}>
            <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#6366f1' }}>500+</div>
            <div style={{ fontSize: '12px', color: '#6b7280' }}>Swapped</div>
          </div>
          <div className="card-glass animate-slideUp stagger-1" style={{ padding: '16px', textAlign: 'center' }}>
            <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#10b981' }}>200+</div>
            <div style={{ fontSize: '12px', color: '#6b7280' }}>Users</div>
          </div>
          <div className="card-glass animate-slideUp stagger-2" style={{ padding: '16px', textAlign: 'center' }}>
            <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#f59e0b' }}>50+</div>
            <div style={{ fontSize: '12px', color: '#6b7280' }}>Cities</div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '30px 20px' }}>
        <Filter />

        {/* Available Products */}
        <section style={{ marginBottom: '40px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '20px' }}>
            <span style={{ fontSize: '24px' }}>🛍️</span>
            <h2 style={{ fontSize: '22px', fontWeight: 'bold', color: '#1f2937' }}>Available Products</h2>
          </div>
          {availableProducts.length === 0 ? (
            <div className="card" style={{ padding: '60px 20px', textAlign: 'center' }}>
              <span style={{ fontSize: '50px', display: 'block', marginBottom: '16px' }}>🔍</span>
              <p style={{ color: '#6b7280' }}>No products available in this location.</p>
            </div>
          ) : (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: '16px' }}>
              {availableProducts.map((product, index) => (
                <ProductCard key={product.id} product={product} index={index} />
              ))}
            </div>
          )}
        </section>

        {/* Swapped Products */}
        <section>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '20px' }}>
            <span style={{ fontSize: '24px' }}>✅</span>
            <h2 style={{ fontSize: '22px', fontWeight: 'bold', color: '#1f2937' }}>Recently Swapped</h2>
          </div>
          {swappedProducts.length === 0 ? (
            <div className="card" style={{ padding: '60px 20px', textAlign: 'center' }}>
              <span style={{ fontSize: '50px', display: 'block', marginBottom: '16px' }}>📭</span>
              <p style={{ color: '#6b7280' }}>No swapped products yet.</p>
            </div>
          ) : (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: '16px' }}>
              {swappedProducts.map((product, index) => (
                <ProductCard key={product.id} product={product} index={index} />
              ))}
            </div>
          )}
        </section>
      </div>

      {/* CTA Section */}
      <div style={{ background: 'linear-gradient(135deg, #6366f1, #a855f7)', padding: '50px 20px', textAlign: 'center', color: 'white', marginTop: '40px' }}>
        <h2 style={{ fontSize: '24px', fontWeight: 'bold', marginBottom: '12px' }}>Ready to Start Swapping?</h2>
        <p style={{ opacity: 0.9, marginBottom: '20px', fontSize: '14px' }}>Join thousands of users exchanging products sustainably</p>
        <button style={{ background: 'white', color: '#6366f1', padding: '14px 28px', borderRadius: '10px', fontWeight: 'bold', border: 'none', cursor: 'pointer', fontSize: '14px' }}>
          Get Started Free 🎉
        </button>
      </div>
    </div>
  );
};

export default Home;
