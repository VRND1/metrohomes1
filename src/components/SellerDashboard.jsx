import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import { FaHome, FaPlus, FaChartBar, FaInbox, FaUser, FaSignOutAlt, FaEye, FaMapMarkerAlt, FaDollarSign, FaBed, FaBath, FaRulerCombined, FaPhone, FaEnvelope, FaExclamationTriangle } from 'react-icons/fa';
import '../styles/SellerDashboard.css';

const SellerDashboard = () => {
  const { currentUser, userRole, signout } = useAuth();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('overview');
  // Mock data - replace with real API calls
  const [stats] = useState({
    totalProperties: 8,
    activeListings: 6,
    totalViews: 1247,
    totalInquiries: 23,
    monthlyRevenue: 45000,
    pendingApprovals: 2
  });

  const [myProperties, setMyProperties] = useState([
    {
      id: 1,
      title: 'Modern 3BHK Apartment',
      price: 250000,
      location: 'Gachibowli, Hyderabad',
      bedrooms: 3,
      bathrooms: 2,
      area: 1500,
      status: 'active',
      views: 156,
      inquiries: 8,
      image: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=400',
      listedDate: '2024-01-10'
    },
    {
      id: 2,
      title: 'Luxury Villa with Pool',
      price: 850000,
      location: 'Banjara Hills, Hyderabad',
      bedrooms: 4,
      bathrooms: 3,
      area: 2800,
      status: 'pending',
      views: 89,
      inquiries: 3,
      image: 'https://images.unsplash.com/photo-1613977257363-707ba9348227?w=400',
      listedDate: '2024-01-15'
    },
    {
      id: 3,
      title: 'Family Home with Garden',
      price: 450000,
      location: 'Madhapur, Hyderabad',
      bedrooms: 3,
      bathrooms: 2,
      area: 2000,
      status: 'sold',
      views: 234,
      inquiries: 12,
      image: 'https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=400',
      listedDate: '2023-12-20'
    }
  ]);

  const [inquiries, setInquiries] = useState([
    {
      id: 1,
      propertyTitle: 'Modern 3BHK Apartment',
      buyerName: 'John Doe',
      buyerEmail: 'john@example.com',
      buyerPhone: '+91 98765 43210',
      message: 'Interested in viewing this property. Available this weekend?',
      status: 'new',
      date: '2024-01-15',
      priority: 'high'
    },
    {
      id: 2,
      propertyTitle: 'Luxury Villa with Pool',
      buyerName: 'Jane Smith',
      buyerEmail: 'jane@example.com',
      buyerPhone: '+91 98765 43211',
      message: 'Please provide more details about amenities and parking',
      status: 'contacted',
      date: '2024-01-14',
      priority: 'medium'
    },
    {
      id: 3,
      propertyTitle: 'Modern 3BHK Apartment',
      buyerName: 'Mike Johnson',
      buyerEmail: 'mike@example.com',
      buyerPhone: '+91 98765 43212',
      message: 'What is the maintenance cost?',
      status: 'responded',
      date: '2024-01-13',
      priority: 'low'
    }
  ]);

  const [analytics] = useState({
    monthlyViews: [120, 145, 167, 189, 234, 156, 178, 201, 189, 167, 145, 123],
    monthlyInquiries: [8, 12, 15, 18, 23, 19, 16, 14, 12, 10, 8, 6],
    topLocations: [
      { location: 'Gachibowli', views: 456, inquiries: 23 },
      { location: 'Banjara Hills', views: 234, inquiries: 12 },
      { location: 'Madhapur', views: 189, inquiries: 8 }
    ]
  });

  useEffect(() => {
    if (!currentUser) {
      navigate('/login');
      return;
    }
    
    // Check if user is seller
    if (userRole !== 'seller') {
      console.log('Access denied: User role is', userRole);
      navigate('/');
      return;
    }
  }, [currentUser, userRole, navigate]);

  const handleSignOut = async () => {
    try {
      await signout();
      navigate('/');
    } catch (error) {
      console.error('Sign out error:', error);
    }
  };

  const handleTabChange = (tab) => {
    setActiveTab(tab);
  };

  const deleteProperty = (propertyId) => {
    setMyProperties(prev => prev.filter(prop => prop.id !== propertyId));
  };

  const updateInquiryStatus = (inquiryId, newStatus) => {
    setInquiries(prev => prev.map(inquiry => 
      inquiry.id === inquiryId ? { ...inquiry, status: newStatus } : inquiry
    ));
  };

  const renderOverview = () => (
    <div className="seller-overview">
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon properties">
            <FaHome />
          </div>
          <div className="stat-content">
            <h3>{stats.totalProperties}</h3>
            <p>Total Properties</p>
            <span className="stat-change positive">+2 this month</span>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon views">
            <FaEye />
          </div>
          <div className="stat-content">
            <h3>{stats.totalViews.toLocaleString()}</h3>
            <p>Total Views</p>
            <span className="stat-change positive">+15% this month</span>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon inquiries">
            <FaInbox />
          </div>
          <div className="stat-content">
            <h3>{stats.totalInquiries}</h3>
            <p>Total Inquiries</p>
            <span className="stat-change positive">+8 this month</span>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon revenue">
            <FaDollarSign />
          </div>
          <div className="stat-content">
            <h3>${stats.monthlyRevenue.toLocaleString()}</h3>
            <p>Monthly Revenue</p>
            <span className="stat-change positive">+12% this month</span>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon pending">
            <FaExclamationTriangle />
          </div>
          <div className="stat-content">
            <h3>{stats.pendingApprovals}</h3>
            <p>Pending Approvals</p>
            <span className="stat-change neutral">Awaiting admin review</span>
          </div>
        </div>
      </div>

      <div className="dashboard-sections">
        <div className="section-card">
          <div className="section-header">
            <h3>My Properties</h3>
            <button className="add-property-btn" onClick={() => setActiveTab('properties')}>
              <FaPlus />
              Add Property
            </button>
          </div>
          <div className="properties-grid">
            {myProperties.slice(0, 2).map(property => (
              <div key={property.id} className="property-card">
                <div className="property-image">
                  <img src={property.image} alt={property.title} />
                  <span className={`status-badge ${property.status}`}>{property.status}</span>
                </div>
                <div className="property-content">
                  <h4>{property.title}</h4>
                  <p className="property-price">${property.price.toLocaleString()}</p>
                  <p className="property-location">
                    <FaMapMarkerAlt /> {property.location}
                  </p>
                  <div className="property-features">
                    <span><FaBed /> {property.bedrooms}</span>
                    <span><FaBath /> {property.bathrooms}</span>
                    <span><FaRulerCombined /> {property.area} sq ft</span>
                  </div>
                  <div className="property-stats">
                    <span><FaEye /> {property.views} views</span>
                    <span><FaInbox /> {property.inquiries} inquiries</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="section-card">
          <div className="section-header">
            <h3>Recent Inquiries</h3>
            <button className="view-all-btn" onClick={() => setActiveTab('inquiries')}>View All</button>
          </div>
          <div className="inquiries-list">
            {inquiries.slice(0, 3).map(inquiry => (
              <div key={inquiry.id} className="inquiry-item">
                <div className="inquiry-info">
                  <h4>{inquiry.propertyTitle}</h4>
                  <p className="buyer-name">{inquiry.buyerName}</p>
                  <p className="inquiry-message">{inquiry.message}</p>
                  <div className="buyer-contact">
                    <span><FaEnvelope /> {inquiry.buyerEmail}</span>
                    <span><FaPhone /> {inquiry.buyerPhone}</span>
                  </div>
                </div>
                <div className="inquiry-status">
                  <span className={`status-badge ${inquiry.status}`}>{inquiry.status}</span>
                  <span className="inquiry-date">{inquiry.date}</span>
                  <button className="action-btn primary">Respond</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  const renderProperties = () => (
    <div className="properties-section">
      <div className="section-header">
        <h2>My Properties</h2>
        <button className="add-property-btn">
          <FaPlus />
          Add New Property
        </button>
      </div>

      <div className="filters">
        <select className="filter-select">
          <option value="">All Status</option>
          <option value="active">Active</option>
          <option value="pending">Pending</option>
          <option value="sold">Sold</option>
          <option value="inactive">Inactive</option>
        </select>
        <select className="filter-select">
          <option value="">All Types</option>
          <option value="apartment">Apartment</option>
          <option value="house">House</option>
          <option value="villa">Villa</option>
        </select>
        <input type="text" placeholder="Search properties..." className="search-input" />
      </div>

      <div className="properties-table">
        <table>
          <thead>
            <tr>
              <th>Property</th>
              <th>Price</th>
              <th>Status</th>
              <th>Views</th>
              <th>Inquiries</th>
              <th>Listed Date</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {myProperties.map(property => (
              <tr key={property.id}>
                <td>
                  <div className="property-info">
                    <img src={property.image} alt={property.title} className="property-thumb" />
                    <div>
                      <h4>{property.title}</h4>
                      <p>{property.location}</p>
                    </div>
                  </div>
                </td>
                <td>${property.price.toLocaleString()}</td>
                <td><span className={`status-badge ${property.status}`}>{property.status}</span></td>
                <td>{property.views}</td>
                <td>{property.inquiries}</td>
                <td>{property.listedDate}</td>
                <td>
                  <button className="action-btn view">View</button>
                  <button className="action-btn edit">Edit</button>
                  <button className="action-btn delete" onClick={() => deleteProperty(property.id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );

  const renderInquiries = () => (
    <div className="inquiries-section">
      <div className="section-header">
        <h2>Property Inquiries</h2>
        <div className="filters">
          <select className="filter-select">
            <option value="">All Status</option>
            <option value="new">New</option>
            <option value="contacted">Contacted</option>
            <option value="responded">Responded</option>
            <option value="closed">Closed</option>
          </select>
          <select className="filter-select">
            <option value="">All Priority</option>
            <option value="high">High</option>
            <option value="medium">Medium</option>
            <option value="low">Low</option>
          </select>
        </div>
      </div>

      <div className="inquiries-list">
        {inquiries.map(inquiry => (
          <div key={inquiry.id} className="inquiry-item">
            <div className="inquiry-info">
              <h4>{inquiry.propertyTitle}</h4>
              <p className="buyer-name">{inquiry.buyerName}</p>
              <p className="inquiry-message">{inquiry.message}</p>
              <div className="buyer-contact">
                <span><FaEnvelope /> {inquiry.buyerEmail}</span>
                <span><FaPhone /> {inquiry.buyerPhone}</span>
              </div>
            </div>
            <div className="inquiry-status">
              <span className={`status-badge ${inquiry.status}`}>{inquiry.status}</span>
              <span className={`priority-badge ${inquiry.priority}`}>{inquiry.priority}</span>
              <span className="inquiry-date">{inquiry.date}</span>
              <div className="inquiry-actions">
                <button className="action-btn primary">Respond</button>
                <select 
                  className="status-select"
                  value={inquiry.status}
                  onChange={(e) => updateInquiryStatus(inquiry.id, e.target.value)}
                >
                  <option value="new">New</option>
                  <option value="contacted">Contacted</option>
                  <option value="responded">Responded</option>
                  <option value="closed">Closed</option>
                </select>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderAnalytics = () => (
    <div className="analytics-section">
      <h2>Property Analytics</h2>
      
      <div className="analytics-grid">
        <div className="analytics-card">
          <h3>Monthly Views</h3>
          <div className="chart-placeholder">
            <div className="chart-bars">
              {analytics.monthlyViews.map((views, index) => (
                <div 
                  key={index} 
                  className="chart-bar" 
                  style={{ height: `${(views / Math.max(...analytics.monthlyViews)) * 100}%` }}
                >
                  <span className="bar-value">{views}</span>
                </div>
              ))}
            </div>
            <p>Property views over the last 12 months</p>
          </div>
        </div>

        <div className="analytics-card">
          <h3>Monthly Inquiries</h3>
          <div className="chart-placeholder">
            <div className="chart-bars">
              {analytics.monthlyInquiries.map((inquiries, index) => (
                <div 
                  key={index} 
                  className="chart-bar" 
                  style={{ height: `${(inquiries / Math.max(...analytics.monthlyInquiries)) * 100}%` }}
                >
                  <span className="bar-value">{inquiries}</span>
                </div>
              ))}
            </div>
            <p>Inquiries received over the last 12 months</p>
          </div>
        </div>

        <div className="analytics-card">
          <h3>Top Performing Locations</h3>
          <div className="location-stats">
            {analytics.topLocations.map((location, index) => (
              <div key={index} className="location-item">
                <div className="location-info">
                  <h4>{location.location}</h4>
                  <p>{location.views} views • {location.inquiries} inquiries</p>
                </div>
                <div className="location-score">
                  {Math.round((location.inquiries / location.views) * 100)}%
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  const renderProfile = () => (
    <div className="profile-section">
      <h2>Seller Profile</h2>
      
      <div className="profile-card">
        <div className="profile-header">
          <div className="profile-avatar">
            <FaUser />
          </div>
          <div className="profile-info">
            <h3>{currentUser?.displayName || 'Seller'}</h3>
            <p>{currentUser?.email}</p>
            <span className="profile-role">Property Seller</span>
          </div>
        </div>

        <div className="profile-details">
          <div className="detail-group">
            <label>Full Name</label>
            <input type="text" defaultValue={currentUser?.displayName || ''} />
          </div>
          <div className="detail-group">
            <label>Email</label>
            <input type="email" defaultValue={currentUser?.email || ''} disabled />
          </div>
          <div className="detail-group">
            <label>Phone</label>
            <input type="tel" placeholder="Enter your phone number" />
          </div>
          <div className="detail-group">
            <label>Company Name (Optional)</label>
            <input type="text" placeholder="Enter company name" />
          </div>
          <div className="detail-group">
            <label>License Number (Optional)</label>
            <input type="text" placeholder="Enter real estate license number" />
          </div>
          <div className="detail-group">
            <label>Years of Experience</label>
            <select defaultValue="">
              <option value="">Select experience</option>
              <option value="0-1">0-1 years</option>
              <option value="1-3">1-3 years</option>
              <option value="3-5">3-5 years</option>
              <option value="5+">5+ years</option>
            </select>
          </div>
        </div>

        <button className="save-profile-btn">Save Changes</button>
      </div>
    </div>
  );

  return (
    <div className="seller-dashboard">
      <div className="dashboard-header">
        <div className="header-left">
          <h1>Seller Dashboard</h1>
          <p>Welcome back, {currentUser?.displayName || 'Seller'}</p>
          <div className="access-notice">
            <FaExclamationTriangle />
            <span>Seller Access: You can only manage your own properties and view your inquiries.</span>
          </div>
        </div>
        <div className="header-right">
          <button className="signout-btn" onClick={handleSignOut}>
            <FaSignOutAlt />
            Sign Out
          </button>
        </div>
      </div>

      <div className="dashboard-content">
        <div className="sidebar">
          <nav className="dashboard-nav">
            <button 
              className={`nav-item ${activeTab === 'overview' ? 'active' : ''}`}
              onClick={() => handleTabChange('overview')}
            >
              <FaHome />
              Overview
            </button>
            <button 
              className={`nav-item ${activeTab === 'properties' ? 'active' : ''}`}
              onClick={() => handleTabChange('properties')}
            >
              <FaHome />
              My Properties
            </button>
            <button 
              className={`nav-item ${activeTab === 'inquiries' ? 'active' : ''}`}
              onClick={() => handleTabChange('inquiries')}
            >
              <FaInbox />
              Inquiries
            </button>
            <button 
              className={`nav-item ${activeTab === 'analytics' ? 'active' : ''}`}
              onClick={() => handleTabChange('analytics')}
            >
              <FaChartBar />
              Analytics
            </button>
            <button 
              className={`nav-item ${activeTab === 'profile' ? 'active' : ''}`}
              onClick={() => handleTabChange('profile')}
            >
              <FaUser />
              Profile
            </button>
          </nav>
        </div>

        <div className="main-content">
          {activeTab === 'overview' && renderOverview()}
          {activeTab === 'properties' && renderProperties()}
          {activeTab === 'inquiries' && renderInquiries()}
          {activeTab === 'analytics' && renderAnalytics()}
          {activeTab === 'profile' && renderProfile()}
        </div>
      </div>
    </div>
  );
};

export default SellerDashboard;
