import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import './Profile.css';

const Profile: React.FC = () => {
  const { user, updateProfile } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: user?.name || '',
    university: user?.university || '',
    location: user?.location || '',
    phone: user?.phone || '',
    bio: user?.bio || ''
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await updateProfile(formData);
    setIsEditing(false);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  if (!user) {
    return (
      <div className="profile-page">
        <div className="container">
          <div className="error-state">
            <h2>User not found</h2>
            <p>Please log in to view your profile</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="profile-page">
      <div className="container">
        <div className="profile-header">
          <div className="profile-avatar-section">
            <img
              src={user.avatar}
              alt={user.name}
              className="profile-avatar"
            />
            {user.verified && (
              <div className="verified-badge">✓</div>
            )}
          </div>
          
          <div className="profile-info">
            <h1 className="profile-name">{user.name}</h1>
            <p className="profile-email">{user.email}</p>
            {user.university && (
              <p className="profile-university">🎓 {user.university}</p>
            )}
            {user.location && (
              <p className="profile-location">📍 {user.location}</p>
            )}
          </div>

          <button
            onClick={() => setIsEditing(!isEditing)}
            className="edit-button"
          >
            {isEditing ? 'Cancel' : 'Edit Profile'}
          </button>
        </div>

        {/* Stats */}
        <div className="profile-stats">
          <div className="stat-box">
            <div className="stat-number">0</div>
            <div className="stat-label">Products</div>
          </div>
          <div className="stat-box">
            <div className="stat-number">0</div>
            <div className="stat-label">Swaps</div>
          </div>
          <div className="stat-box">
            <div className="stat-number">5.0</div>
            <div className="stat-label">Rating</div>
          </div>
          <div className="stat-box">
            <div className="stat-number">0</div>
            <div className="stat-label">Reviews</div>
          </div>
        </div>

        {/* Bio Section */}
        {!isEditing ? (
          <div className="profile-section">
            <h2 className="section-title">About</h2>
            <div className="section-content">
              {user.bio || 'No bio added yet.'}
            </div>
          </div>
        ) : (
          <div className="profile-section">
            <h2 className="section-title">Edit Profile</h2>
            <form onSubmit={handleSubmit} className="edit-form">
              <div className="form-group">
                <label className="form-label">Name</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  className="form-input"
                />
              </div>

              <div className="form-group">
                <label className="form-label">University</label>
                <input
                  type="text"
                  name="university"
                  value={formData.university}
                  onChange={handleInputChange}
                  className="form-input"
                />
              </div>

              <div className="form-group">
                <label className="form-label">Location</label>
                <input
                  type="text"
                  name="location"
                  value={formData.location}
                  onChange={handleInputChange}
                  className="form-input"
                />
              </div>

              <div className="form-group">
                <label className="form-label">Phone</label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  className="form-input"
                />
              </div>

              <div className="form-group">
                <label className="form-label">Bio</label>
                <textarea
                  name="bio"
                  value={formData.bio}
                  onChange={handleInputChange}
                  className="form-textarea"
                  rows={4}
                />
              </div>

              <button type="submit" className="save-button">
                Save Changes
              </button>
            </form>
          </div>
        )}

        {/* Contact Info */}
        <div className="profile-section">
          <h2 className="section-title">Contact Information</h2>
          <div className="contact-info">
            <div className="contact-item">
              <span className="contact-icon">📧</span>
              <span className="contact-text">{user.email}</span>
            </div>
            {user.phone && (
              <div className="contact-item">
                <span className="contact-icon">📱</span>
                <span className="contact-text">{user.phone}</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;