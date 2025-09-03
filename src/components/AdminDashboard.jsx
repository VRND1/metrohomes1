import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { isMainAdmin } from '../config/adminConfig';
import { 
  FaHome, 
  FaUsers, 
  FaBuilding, 
  FaPlus, 
  FaTrash, 
  FaEdit, 
  FaCheckCircle, 
  FaTimesCircle,
  FaSignOutAlt,
  FaCog
} from 'react-icons/fa';
import '../styles/AdminDashboard.css';

const AdminDashboard = () => {
  const navigate = useNavigate();
  const { currentUser, signout } = useAuth();
  const [activeTab, setActiveTab] = useState('overview');
  const [properties, setProperties] = useState([
    {
      id: 1,
      title: 'Modern 3-Bedroom Apartment',
      price: '$450,000',
      location: 'Downtown',
      status: 'active',
      seller: 'John Smith',
      dateAdded: '2024-01-15'
    },
    {
      id: 2,
      title: 'Luxury Villa with Pool',
      price: '$1,200,000',
      location: 'Suburban Area',
      status: 'pending',
      seller: 'Sarah Johnson',
      dateAdded: '2024-01-16'
    }
  ]);

  const handleSignOut = async () => {
    try {
      await signout();
      navigate('/');
    } catch (error) {
      console.error('Error signing out:', error);
    }
  };

  const handleDeleteProperty = (propertyId) => {
    if (window.confirm('Are you sure you want to delete this property?')) {
      setProperties(prev => prev.filter(prop => prop.id !== propertyId));
    }
  };

  const handleApproveProperty = (propertyId) => {
    setProperties(prev => prev.map(prop => 
      prop.id === propertyId ? { ...prop, status: 'active' } : prop
    ));
  };

  const handleRejectProperty = (propertyId) => {
    setProperties(prev => prev.map(prop => 
      prop.id === propertyId ? { ...prop, status: 'rejected' } : prop
    ));
  };

  const isMainAdminUser = isMainAdmin(currentUser?.email);

  return (
    <div className="admin-dashboard">
      <div className="admin-header">
        <div className="admin-header-content">
          <h1>Admin Dashboard</h1>
          <div className="admin-user-info">
            <span>Welcome, {currentUser?.displayName || currentUser?.email}</span>
            {isMainAdminUser && <span className="main-admin-badge">Main Admin</span>}
            <button onClick={handleSignOut} className="signout-btn">
              <FaSignOutAlt /> Sign Out
            </button>
          </div>
        </div>
      </div>

      <div className="admin-content">
        <div className="admin-sidebar">
          <nav className="admin-nav">
            <button 
              className={`nav-item ${activeTab === 'overview' ? 'active' : ''}`}
              onClick={() => setActiveTab('overview')}
            >
              <FaHome /> Overview
            </button>
            
            {isMainAdminUser && (
              <>
                <button 
                  className={`nav-item ${activeTab === 'properties' ? 'active' : ''}`}
                  onClick={() => setActiveTab('properties')}
                >
                  <FaBuilding /> Property Management
                </button>
                
                <button 
                  className={`nav-item ${activeTab === 'sellers' ? 'active' : ''}`}
                  onClick={() => setActiveTab('sellers')}
                >
                  <FaUsers /> Seller Approval
                </button>
                
                <button 
                  className={`nav-item ${activeTab === 'add-property' ? 'active' : ''}`}
                  onClick={() => setActiveTab('add-property')}
                >
                  <FaPlus /> Add Property
                </button>
              </>
            )}
            
            <button 
              className={`nav-item ${activeTab === 'settings' ? 'active' : ''}`}
              onClick={() => setActiveTab('settings')}
            >
              <FaCog /> Settings
            </button>
          </nav>
        </div>

        <div className="admin-main">
          {activeTab === 'overview' && (
            <div className="overview-section">
              <h2>Dashboard Overview</h2>
              <div className="stats-grid">
                <div className="stat-card">
                  <h3>Total Properties</h3>
                  <p className="stat-number">{properties.length}</p>
                </div>
                <div className="stat-card">
                  <h3>Active Properties</h3>
                  <p className="stat-number">{properties.filter(p => p.status === 'active').length}</p>
                </div>
                <div className="stat-card">
                  <h3>Pending Approval</h3>
                  <p className="stat-number">{properties.filter(p => p.status === 'pending').length}</p>
                </div>
                <div className="stat-card">
                  <h3>Total Sellers</h3>
                  <p className="stat-number">12</p>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'properties' && isMainAdminUser && (
            <div className="properties-section">
              <h2>Property Management</h2>
              <div className="properties-list">
                {properties.map(property => (
                  <div key={property.id} className="property-card">
                    <div className="property-info">
                      <h4>{property.title}</h4>
                      <p><strong>Price:</strong> {property.price}</p>
                      <p><strong>Location:</strong> {property.location}</p>
                      <p><strong>Seller:</strong> {property.seller}</p>
                      <p><strong>Date Added:</strong> {property.dateAdded}</p>
                      <span className={`status-badge ${property.status}`}>
                        {property.status}
                      </span>
                    </div>
                    <div className="property-actions">
                      {property.status === 'pending' && (
                        <>
                          <button 
                            onClick={() => handleApproveProperty(property.id)}
                            className="approve-btn"
                          >
                            <FaCheckCircle /> Approve
                          </button>
                          <button 
                            onClick={() => handleRejectProperty(property.id)}
                            className="reject-btn"
                          >
                            <FaTimesCircle /> Reject
                          </button>
                        </>
                      )}
                      <button 
                        onClick={() => handleDeleteProperty(property.id)}
                        className="delete-btn"
                      >
                        <FaTrash /> Delete
                      </button>
                      <button className="edit-btn">
                        <FaEdit /> Edit
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'sellers' && isMainAdminUser && (
            <div className="sellers-section">
              <h2>Seller Approval System</h2>
              <p>Manage seller requests and approvals</p>
              <button 
                onClick={() => navigate('/seller-approval')}
                className="primary-btn"
              >
                Open Seller Approval System
              </button>
            </div>
          )}

          {activeTab === 'add-property' && isMainAdminUser && (
            <div className="add-property-section">
              <h2>Add New Property</h2>
              <p>Add properties directly to the system</p>
              <button 
                onClick={() => navigate('/add-listing')}
                className="primary-btn"
              >
                <FaPlus /> Add New Property
              </button>
            </div>
          )}

          {activeTab === 'settings' && (
            <div className="settings-section">
              <h2>Admin Settings</h2>
              <p>Configure admin dashboard settings</p>
              <div className="settings-grid">
                <div className="setting-card">
                  <h4>Email Notifications</h4>
                  <p>Manage notification preferences</p>
                </div>
                <div className="setting-card">
                  <h4>System Preferences</h4>
                  <p>Configure system settings</p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard; 