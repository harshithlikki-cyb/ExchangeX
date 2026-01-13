import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import Footer from '../components/Footer';

const StaticPages = () => {
  const location = useLocation();
  const path = location.pathname;

  const pageContent = {
    '/help': {
      title: 'Help Center',
      icon: '❓',
      content: [
        { q: 'How do I create a swap request?', a: 'Browse products, click "Request Swap", select your item to exchange, and fill in your contact details.' },
        { q: 'How do I list my product?', a: 'Go to your Profile and click "Add Product" to list items you want to exchange.' },
        { q: 'Is Swapify free to use?', a: 'Yes! Swapify is completely free for all students.' },
        { q: 'How do I contact another user?', a: 'Once your swap request is accepted, you can chat directly with the product owner.' }
      ]
    },
    '/safety': {
      title: 'Safety Guidelines',
      icon: '🛡️',
      content: [
        { q: 'Meet in Public Places', a: 'Always meet in well-lit, public areas like campus cafeterias or libraries.' },
        { q: 'Bring a Friend', a: 'Consider bringing a friend along for your first few exchanges.' },
        { q: 'Verify Products', a: 'Inspect items carefully before completing the swap.' },
        { q: 'Trust Your Instincts', a: 'If something feels off, don\'t proceed with the exchange.' }
      ]
    },
    '/terms': {
      title: 'Terms of Service',
      icon: '📜',
      content: [
        { q: 'User Agreement', a: 'By using Swapify, you agree to exchange items honestly and respectfully.' },
        { q: 'Prohibited Items', a: 'Illegal items, weapons, and hazardous materials are strictly prohibited.' },
        { q: 'Account Responsibility', a: 'You are responsible for all activity under your account.' },
        { q: 'Dispute Resolution', a: 'Contact our support team for help resolving any disputes.' }
      ]
    },
    '/privacy': {
      title: 'Privacy Policy',
      icon: '🔒',
      content: [
        { q: 'Data Collection', a: 'We collect only essential information needed to facilitate exchanges.' },
        { q: 'Data Protection', a: 'Your personal information is encrypted and securely stored.' },
        { q: 'Third Parties', a: 'We never sell your data to third parties.' },
        { q: 'Your Rights', a: 'You can request to view or delete your data at any time.' }
      ]
    },
    '/contact': {
      title: 'Contact Us',
      icon: '📧',
      content: [
        { q: 'Email', a: 'support@swapify.com' },
        { q: 'Response Time', a: 'We typically respond within 24 hours.' },
        { q: 'Office Hours', a: 'Monday - Friday, 9 AM - 6 PM IST' },
        { q: 'Social Media', a: 'Follow us on Instagram, Twitter, and Facebook for updates!' }
      ]
    }
  };

  const page = pageContent[path] || {
    title: 'Page Not Found',
    icon: '🔍',
    content: [{ q: 'Oops!', a: 'The page you\'re looking for doesn\'t exist.' }]
  };

  return (
    <div style={{ minHeight: '100vh', background: 'linear-gradient(135deg, #eff6ff 0%, #f0fdf4 100%)' }}>
      <div style={{ maxWidth: '800px', margin: '0 auto', padding: '40px 20px' }}>
        <Link to="/" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', color: '#3b82f6', textDecoration: 'none', marginBottom: '24px', fontWeight: '600' }}>
          ← Back to Home
        </Link>
        
        <div className="card animate-slideUp" style={{ padding: '40px' }}>
          <div style={{ textAlign: 'center', marginBottom: '40px' }}>
            <span style={{ fontSize: '60px', display: 'block', marginBottom: '16px' }}>{page.icon}</span>
            <h1 style={{ fontSize: '32px', fontWeight: 'bold', color: '#1f2937', marginBottom: '8px' }}>{page.title}</h1>
            <p style={{ color: '#6b7280' }}>Everything you need to know</p>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            {page.content.map((item, index) => (
              <div key={index} style={{ padding: '20px', background: 'linear-gradient(135deg, rgba(59, 130, 246, 0.05), rgba(16, 185, 129, 0.05))', borderRadius: '12px', borderLeft: '4px solid #3b82f6' }}>
                <h3 style={{ fontWeight: 'bold', color: '#1f2937', marginBottom: '8px', fontSize: '16px' }}>{item.q}</h3>
                <p style={{ color: '#4b5563', lineHeight: 1.6 }}>{item.a}</p>
              </div>
            ))}
          </div>

          <div style={{ marginTop: '40px', textAlign: 'center' }}>
            <p style={{ color: '#6b7280', marginBottom: '16px' }}>Still have questions?</p>
            <Link to="/contact" className="btn-primary" style={{ display: 'inline-block' }}>
              Contact Support
            </Link>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default StaticPages;
