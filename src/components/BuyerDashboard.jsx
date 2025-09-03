import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import { FaHome, FaHeart, FaSearch, FaHistory, FaUser, FaSignOutAlt, FaEye, FaMapMarkerAlt, FaBed, FaBath, FaRulerCombined } from 'react-icons/fa';
import '../styles/BuyerDashboard.css';

const BuyerDashboard = () => {
  const { currentUser, userRole, signout } = useAuth();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('overview');
  // Mock data - replace with real API calls
  const [stats] = useState({
    propertiesViewed: 45,
    favoritesCount: 12,
    savedSearches: 5,
    inquiriesSent: 8,
    totalProperties: 1250
  });

  const [favoriteProperties, setFavoriteProperties] = useState([
    {
      id: 1,
      title: 'Modern 3BHK Apartment',
      price: 250000,
      location: 'Gachibowli, Hyderabad',
      bedrooms: 3,
      bathrooms: 2,
      area: 1500,
      image: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=400',
      status: 'available'
    },
    {
      id: 2,
      title: 'Luxury Villa with Pool',
      price: 850000,
      location: 'Banjara Hills, Hyderabad',
      bedrooms: 4,
      bathrooms: 3,
      area: 2800,
      image: 'https://images.unsplash.com/photo-1613977257363-707ba9348227?w=400',
      status: 'available'
    },
    {
      id: 3,
      title: 'Family Home with Garden',
      price: 450000,
      location: 'Madhapur, Hyderabad',
      bedrooms: 3,
      bathrooms: 2,
      area: 2000,
      image: 'https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=400',
      status: 'sold'
    }
  ]);

  const [recentViews] = useState([
    {
      id: 1,
      title: 'Cozy 2BHK Apartment',
      price: 180000,
      location: 'Hitech City, Hyderabad',
      viewedAt: '2024-01-15',
      image: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=400'
    },
    {
      id: 2,
      title: 'Premium Office Space',
      price: 320000,
      location: 'Gachibowli, Hyderabad',
      viewedAt: '2024-01-14',
      image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=400'
    }
  ]);

  const [savedSearches] = useState([
    {
      id: 1,
      name: '3BHK in Gachibowli',
      criteria: '3 bedrooms, Gachibowli, 2-3 Cr',
      lastSearch: '2024-01-15',
      results: 12
    },
    {
      id: 2,
      name: 'Villas in Banjara Hills',
      criteria: 'Villa, Banjara Hills, 5+ Cr',
      lastSearch: '2024-01-10',
      results: 8
    }
  ]);

  const [inquiries] = useState([
    {
      id: 1,
      propertyTitle: 'Modern 3BHK Apartment',
      message: 'Interested in viewing this property',
      status: 'pending',
      date: '2024-01-15',
      agent: 'Sarah Wilson'
    },
    {
      id: 2,
      propertyTitle: 'Luxury Villa with Pool',
      message: 'Please provide more details about amenities',
      status: 'responded',
      date: '2024-01-12',
      agent: 'David Brown'
    }
  ]);

  useEffect(() => {
    if (!currentUser) {
      navigate('/login');
      return;
    }
    
    // Check if user is buyer
    if (userRole !== 'buyer') {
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

  const removeFavorite = (propertyId) => {
    setFavoriteProperties(prev => prev.filter(prop => prop.id !== propertyId));
  };

  const renderOverview = () => (
    <div className="buyer-overview">
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon views">
            <FaEye />
          </div>
          <div className="stat-content">
            <h3>{stats.propertiesViewed}</h3>
            <p>Properties Viewed</p>
            <span className="stat-change positive">+5 this week</span>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon favorites">
            <FaHeart />
          </div>
          <div className="stat-content">
            <h3>{stats.favoritesCount}</h3>
            <p>Favorites</p>
            <span className="stat-change neutral">Saved properties</span>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon searches">
            <FaSearch />
          </div>
          <div className="stat-content">
            <h3>{stats.savedSearches}</h3>
            <p>Saved Searches</p>
            <span className="stat-change positive">+2 this month</span>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon inquiries">
            <FaHistory />
          </div>
          <div className="stat-content">
            <h3>{stats.inquiriesSent}</h3>
            <p>Inquiries Sent</p>
            <span className="stat-change positive">+3 this month</span>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon total">
            <FaHome />
          </div>
          <div className="stat-content">
            <h3>{stats.totalProperties.toLocaleString()}</h3>
            <p>Properties Available</p>
            <span className="stat-change positive">Browse all properties</span>
          </div>
        </div>
      </div>

      <div className="dashboard-sections">
        <div className="section-card">
          <div className="section-header">
            <h3>Favorite Properties</h3>
            <button className="view-all-btn" onClick={() => setActiveTab('favorites')}>View All</button>
          </div>
          <div className="properties-grid">
            {favoriteProperties.slice(0, 2).map(property => (
              <div key={property.id} className="property-card">
                <div className="property-image">
                  <img src={property.image} alt={property.title} />
                  <button 
                    className="remove-favorite-btn"
                    onClick={() => removeFavorite(property.id)}
                  >
                    ×
                  </button>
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
                  <span className={`status-badge ${property.status}`}>{property.status}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="section-card">
          <div className="section-header">
            <h3>Recent Views</h3>
            <button className="view-all-btn" onClick={() => setActiveTab('history')}>View All</button>
          </div>
          <div className="recent-views-list">
            {recentViews.map(property => (
              <div key={property.id} className="view-item">
                <img src={property.image} alt={property.title} className="view-image" />
                <div className="view-info">
                  <h4>{property.title}</h4>
                  <p className="view-price">${property.price.toLocaleString()}</p>
                  <p className="view-location">{property.location}</p>
                  <span className="view-date">Viewed on {property.viewedAt}</span>
                </div>
                <button className="view-again-btn">View Again</button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  const renderFavorites = () => (
    <div className="favorites-section">
      <div className="section-header">
        <h2>My Favorite Properties</h2>
        <div className="filters">
          <select className="filter-select">
            <option value="">All Types</option>
            <option value="apartment">Apartment</option>
            <option value="house">House</option>
            <option value="villa">Villa</option>
          </select>
          <select className="filter-select">
            <option value="">All Status</option>
            <option value="available">Available</option>
            <option value="sold">Sold</option>
            <option value="pending">Pending</option>
          </select>
        </div>
      </div>

      <div className="properties-grid">
        {favoriteProperties.map(property => (
          <div key={property.id} className="property-card">
            <div className="property-image">
              <img src={property.image} alt={property.title} />
              <button 
                className="remove-favorite-btn"
                onClick={() => removeFavorite(property.id)}
              >
                ×
              </button>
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
              <div className="property-actions">
                <span className={`status-badge ${property.status}`}>{property.status}</span>
                <button className="action-btn primary">Contact Agent</button>
                <button className="action-btn secondary">View Details</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderSearches = () => (
    <div className="searches-section">
      <div className="section-header">
        <h2>Saved Searches</h2>
        <button className="new-search-btn">
          <FaSearch />
          New Search
        </button>
      </div>

      <div className="searches-list">
        {savedSearches.map(search => (
          <div key={search.id} className="search-item">
            <div className="search-info">
              <h4>{search.name}</h4>
              <p>{search.criteria}</p>
              <span className="search-results">{search.results} properties found</span>
            </div>
            <div className="search-actions">
              <span className="search-date">Last search: {search.lastSearch}</span>
              <button className="action-btn primary">Run Search</button>
              <button className="action-btn secondary">Edit</button>
              <button className="action-btn delete">Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderInquiries = () => (
    <div className="inquiries-section">
      <div className="section-header">
        <h2>My Inquiries</h2>
      </div>

      <div className="inquiries-list">
        {inquiries.map(inquiry => (
          <div key={inquiry.id} className="inquiry-item">
            <div className="inquiry-info">
              <h4>{inquiry.propertyTitle}</h4>
              <p>{inquiry.message}</p>
              <span className="inquiry-agent">Agent: {inquiry.agent}</span>
            </div>
            <div className="inquiry-status">
              <span className={`status-badge ${inquiry.status}`}>{inquiry.status}</span>
              <span className="inquiry-date">{inquiry.date}</span>
              <button className="action-btn primary">View Response</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderBrowseProperties = () => (
    <div className="browse-properties-section">
      <div className="section-header">
        <h2>Browse All Properties</h2>
        <div className="search-filters">
          <input type="text" placeholder="Search properties..." className="search-input" />
          <select className="filter-select">
            <option value="">All Types</option>
            <option value="apartment">Apartment</option>
            <option value="house">House</option>
            <option value="villa">Villa</option>
          </select>
          <select className="filter-select">
            <option value="">All Locations</option>
            <option value="gachibowli">Gachibowli</option>
            <option value="banjara-hills">Banjara Hills</option>
            <option value="madhapur">Madhapur</option>
          </select>
        </div>
      </div>

      <div className="properties-grid">
        {favoriteProperties.map(property => (
          <div key={property.id} className="property-card">
            <div className="property-image">
              <img src={property.image} alt={property.title} />
              <button className="favorite-btn">
                <FaHeart />
              </button>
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
              <div className="property-actions">
                <button className="action-btn primary">View Details</button>
                <button className="action-btn secondary">Contact Seller</button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="pagination">
        <button className="page-btn">Previous</button>
        <span className="page-info">Page 1 of 10</span>
        <button className="page-btn">Next</button>
      </div>
    </div>
  );

  const renderProfile = () => (
    <div className="profile-section">
      <h2>My Profile</h2>
      
      <div className="profile-card">
        <div className="profile-header">
          <div className="profile-avatar">
            <FaUser />
          </div>
          <div className="profile-info">
            <h3>{currentUser?.displayName || 'Buyer'}</h3>
            <p>{currentUser?.email}</p>
            <span className="profile-role">Buyer</span>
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
            <label>Preferred Location</label>
            <input type="text" placeholder="e.g., Gachibowli, Hyderabad" />
          </div>
          <div className="detail-group">
            <label>Budget Range</label>
            <select defaultValue="">
              <option value="">Select budget range</option>
              <option value="1-2">$1M - $2M</option>
              <option value="2-5">$2M - $5M</option>
              <option value="5-10">$5M - $10M</option>
              <option value="10+">$10M+</option>
            </select>
          </div>
        </div>

        <button className="save-profile-btn">Save Changes</button>
      </div>
    </div>
  );

  return (
    <div className="buyer-dashboard">
      <div className="dashboard-header">
        <div className="header-left">
          <h1>Buyer Dashboard</h1>
          <p>Welcome back, {currentUser?.displayName || 'Buyer'}</p>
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
              className={`nav-item ${activeTab === 'favorites' ? 'active' : ''}`}
              onClick={() => handleTabChange('favorites')}
            >
              <FaHeart />
              Favorites
            </button>
            <button 
              className={`nav-item ${activeTab === 'searches' ? 'active' : ''}`}
              onClick={() => handleTabChange('searches')}
            >
              <FaSearch />
              Saved Searches
            </button>
            <button 
              className={`nav-item ${activeTab === 'inquiries' ? 'active' : ''}`}
              onClick={() => handleTabChange('inquiries')}
            >
              <FaHistory />
              Inquiries
            </button>
            <button 
              className={`nav-item ${activeTab === 'browse' ? 'active' : ''}`}
              onClick={() => handleTabChange('browse')}
            >
              <FaSearch />
              Browse Properties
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
          {activeTab === 'favorites' && renderFavorites()}
          {activeTab === 'searches' && renderSearches()}
          {activeTab === 'inquiries' && renderInquiries()}
          {activeTab === 'browse' && renderBrowseProperties()}
          {activeTab === 'profile' && renderProfile()}
        </div>
      </div>
    </div>
  );
};

export default BuyerDashboard;
