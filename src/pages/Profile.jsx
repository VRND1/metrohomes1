import React, { useState, useEffect, useCallback } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import { FaUser, FaEnvelope, FaPhone, FaMapMarkerAlt, FaBuilding, FaIdCard, FaGraduationCap, FaSave, FaArrowLeft } from 'react-icons/fa';
import '../styles/Profile.css';

const Profile = () => {
  const { currentUser, userRole, signout } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  // Form state
  const [formData, setFormData] = useState({
    name: currentUser?.displayName || '',
    email: currentUser?.email || '',
    phone: '',
    preferredLocation: '',
    budgetRange: '',
    companyName: '',
    licenseNumber: '',
    experience: ''
  });

  const loadProfileData = useCallback(async () => {
    try {
      setLoading(true);
      const token = await currentUser.getIdToken();
      const response = await fetch(`http://localhost:5000/api/${userRole}/profile`, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      if (response.ok) {
        const data = await response.json();
        setFormData(prev => ({
          ...prev,
          ...data.user
        }));
      }
    } catch (error) {
      console.error('Error loading profile:', error);
    } finally {
      setLoading(false);
    }
  }, [currentUser, userRole]);

  useEffect(() => {
    if (!currentUser) {
      navigate('/login');
      return;
    }

    // Load user profile data
    loadProfileData();
  }, [currentUser, navigate, loadProfileData]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSaveProfile = async () => {
    try {
      setLoading(true);
      const token = await currentUser.getIdToken();
      const response = await fetch(`http://localhost:5000/api/${userRole}/profile`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(formData)
      });

      if (response.ok) {
        setMessage('Profile updated successfully!');
        setTimeout(() => setMessage(''), 3000);
      } else {
        setMessage('Failed to update profile');
      }
    } catch (error) {
      console.error('Error updating profile:', error);
      setMessage('Error updating profile');
    } finally {
      setLoading(false);
    }
  };

  const handleSignOut = async () => {
    try {
      await signout();
      navigate('/');
    } catch (error) {
      console.error('Sign out error:', error);
    }
  };

  const getDashboardLink = () => {
    switch (userRole) {
      case 'admin':
        return '/admin-dashboard';
      case 'seller':
        return '/seller-dashboard';
      case 'buyer':
        return '/buyer-dashboard';
      default:
        return '/';
    }
  };

  const getDashboardName = () => {
    switch (userRole) {
      case 'admin':
        return 'Admin Dashboard';
      case 'seller':
        return 'Seller Dashboard';
      case 'buyer':
        return 'Buyer Dashboard';
      default:
        return 'Dashboard';
    }
  };

  if (loading && !formData.name) {
    return (
      <div className="profile-loading">
        <div className="loading-spinner"></div>
        <p>Loading profile...</p>
      </div>
    );
  }

  return (
    <div className="profile-page">
      <div className="profile-container">
        {/* Header */}
        <div className="profile-header">
          <button className="back-btn" onClick={() => navigate(getDashboardLink())}>
            <FaArrowLeft />
            Back to {getDashboardName()}
          </button>
          <h1>My Profile</h1>
          <button className="signout-btn" onClick={handleSignOut}>
            Sign Out
          </button>
        </div>

        {/* Profile Card */}
        <div className="profile-card">
          <div className="profile-avatar-section">
            <div className="profile-avatar">
              <FaUser />
            </div>
            <div className="profile-info">
              <h2>{formData.name || 'User'}</h2>
              <p className="user-email">
                <FaEnvelope />
                {formData.email}
              </p>
              <span className={`role-badge ${userRole}`}>
                {userRole?.charAt(0).toUpperCase() + userRole?.slice(1)}
              </span>
            </div>
          </div>

          {/* Message */}
          {message && (
            <div className={`message ${message.includes('successfully') ? 'success' : 'error'}`}>
              {message}
            </div>
          )}

          {/* Profile Form */}
          <div className="profile-form">
            <div className="form-section">
              <h3>Basic Information</h3>
              <div className="form-grid">
                <div className="form-group">
                  <label>
                    <FaUser />
                    Full Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="Enter your full name"
                  />
                </div>

                <div className="form-group">
                  <label>
                    <FaEnvelope />
                    Email
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    disabled
                    className="disabled"
                  />
                </div>

                <div className="form-group">
                  <label>
                    <FaPhone />
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    placeholder="Enter your phone number"
                  />
                </div>
              </div>
            </div>

            {/* Role-specific fields */}
            {userRole === 'buyer' && (
              <div className="form-section">
                <h3>Buyer Preferences</h3>
                <div className="form-grid">
                  <div className="form-group">
                    <label>
                      <FaMapMarkerAlt />
                      Preferred Location
                    </label>
                    <input
                      type="text"
                      name="preferredLocation"
                      value={formData.preferredLocation}
                      onChange={handleInputChange}
                      placeholder="e.g., Gachibowli, Hyderabad"
                    />
                  </div>

                  <div className="form-group">
                    <label>
                      <FaUser />
                      Budget Range
                    </label>
                    <select
                      name="budgetRange"
                      value={formData.budgetRange}
                      onChange={handleInputChange}
                    >
                      <option value="">Select budget range</option>
                      <option value="1-2">$1M - $2M</option>
                      <option value="2-5">$2M - $5M</option>
                      <option value="5-10">$5M - $10M</option>
                      <option value="10+">$10M+</option>
                    </select>
                  </div>
                </div>
              </div>
            )}

            {userRole === 'seller' && (
              <div className="form-section">
                <h3>Professional Information</h3>
                <div className="form-grid">
                  <div className="form-group">
                    <label>
                      <FaBuilding />
                      Company Name
                    </label>
                    <input
                      type="text"
                      name="companyName"
                      value={formData.companyName}
                      onChange={handleInputChange}
                      placeholder="Enter company name (optional)"
                    />
                  </div>

                  <div className="form-group">
                    <label>
                      <FaIdCard />
                      License Number
                    </label>
                    <input
                      type="text"
                      name="licenseNumber"
                      value={formData.licenseNumber}
                      onChange={handleInputChange}
                      placeholder="Enter real estate license number (optional)"
                    />
                  </div>

                  <div className="form-group">
                    <label>
                      <FaGraduationCap />
                      Years of Experience
                    </label>
                    <select
                      name="experience"
                      value={formData.experience}
                      onChange={handleInputChange}
                    >
                      <option value="">Select experience</option>
                      <option value="0-1">0-1 years</option>
                      <option value="1-3">1-3 years</option>
                      <option value="3-5">3-5 years</option>
                      <option value="5+">5+ years</option>
                    </select>
                  </div>
                </div>
              </div>
            )}

            {/* Save Button */}
            <div className="form-actions">
              <button 
                className="save-btn" 
                onClick={handleSaveProfile}
                disabled={loading}
              >
                <FaSave />
                {loading ? 'Saving...' : 'Save Changes'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
