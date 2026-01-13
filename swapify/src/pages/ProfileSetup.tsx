import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './ProfileSetup.css';

const ProfileSetup: React.FC = () => {
  const navigate = useNavigate();
  const { user, completeProfile } = useAuth();
  
  const [formData, setFormData] = useState({
    university: '',
    location: '',
    phone: '',
    bio: ''
  });
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!formData.university || !formData.location) {
      setError('Please fill in all required fields');
      return;
    }

    try {
      await completeProfile(formData);
      navigate('/dashboard');
    } catch (err) {
      setError('Failed to complete profile');
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="profile-setup-page">
      <div className="setup-container">
        <div className="setup-header">
          <h1 className="setup-title">Complete Your Profile</h1>
          <p className="setup-subtitle">Help others know more about you</p>
        </div>

        <div className="setup-card">
          <div className="user-preview">
            <img
              src={user?.avatar}
              alt={user?.name}
              className="preview-avatar"
            />
            <div className="preview-info">
              <h3 className="preview-name">{user?.name}</h3>
              <p className="preview-email">{user?.email}</p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="setup-form">
            <div className="form-group">
              <label className="form-label">
                University / College <span className="required">*</span>
              </label>
              <input
                type="text"
                name="university"
                value={formData.university}
                onChange={handleInputChange}
                required
                className="form-input"
                placeholder="e.g., Stanford University"
              />
            </div>

            <div className="form-group">
              <label className="form-label">
                Campus Location <span className="required">*</span>
              </label>
              <input
                type="text"
                name="location"
                value={formData.location}
                onChange={handleInputChange}
                required
                className="form-input"
                placeholder="e.g., Main Campus, Building A"
              />
            </div>

            <div className="form-group">
              <label className="form-label">
                Phone Number (Optional)
              </label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleInputChange}
                className="form-input"
                placeholder="e.g., +1 234 567 8900"
              />
            </div>

            <div className="form-group">
              <label className="form-label">
                Bio (Optional)
              </label>
              <textarea
                name="bio"
                value={formData.bio}
                onChange={handleInputChange}
                className="form-textarea"
                placeholder="Tell us a bit about yourself..."
                rows={4}
              />
            </div>

            {error && (
              <div className="error-message">
                {error}
              </div>
            )}

            <button
              type="submit"
              className="submit-button"
            >
              Complete Profile
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ProfileSetup;