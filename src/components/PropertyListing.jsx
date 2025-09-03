import React, { useState, useEffect, useCallback } from 'react';
import { useAuth } from '../contexts/AuthContext';
import PropertySearchSimple from './PropertySearchSimple';
import PropertyCardSimple from './PropertyCardSimple';
import AddListing from './AddListing';
import { FaFilter, FaSort, FaMapMarkerAlt, FaHeart, FaPlus } from 'react-icons/fa';
import '../styles/PropertyListing.css';

const PropertyListing = () => {
  const { currentUser, userRole } = useAuth();
  const [properties, setProperties] = useState([]);
  const [filteredProperties, setFilteredProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [favorites, setFavorites] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalProperties, setTotalProperties] = useState(0);
  const [viewMode, setViewMode] = useState('grid'); // 'grid' or 'list'
  const [sortBy, setSortBy] = useState('newest');
  const [showFilters, setShowFilters] = useState(false);
  const [showAddListing, setShowAddListing] = useState(false);

  // Sample property data
  const sampleProperties = [
    {
      _id: 1,
      title: "Luxury 3BHK Villa in Gachibowli",
      description: "Beautiful independent villa with modern amenities, swimming pool, and garden. Perfect for families seeking luxury living.",
      price: 8500000,
      features: {
        area: 2500,
        areaUnit: "sq.ft",
        bedrooms: 3,
        bathrooms: 3
      },
      location: {
        state: "Telangana",
        city: "Hyderabad",
        address: "Gachibowli"
      },
      images: [{
        url: "https://images.unsplash.com/photo-1560185008-5b86e4f96337?w=400"
      }],
      type: "villa",
      status: "for-sale",
      isFeatured: true,
      isActive: true,
      views: 150,
      favorites: [],
      createdAt: new Date()
    },
    {
      _id: 2,
      title: "Modern 2BHK Apartment in Banjara Hills",
      description: "Contemporary apartment with stunning city views, modular kitchen, and premium finishes.",
      price: 6500000,
      features: {
        area: 1200,
        areaUnit: "sq.ft",
        bedrooms: 2,
        bathrooms: 2
      },
      location: {
        state: "Telangana",
        city: "Hyderabad",
        address: "Banjara Hills"
      },
      images: [{
        url: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=400"
      }],
      type: "apartment",
      status: "for-sale",
      isFeatured: true,
      isActive: true,
      views: 120,
      favorites: [],
      createdAt: new Date()
    },
    {
      _id: 3,
      title: "Premium 4BHK Villa in Jubilee Hills",
      description: "Spacious villa with servant quarters, home theater, and landscaped garden. Ideal for large families.",
      price: 12000000,
      features: {
        area: 3500,
        areaUnit: "sq.ft",
        bedrooms: 4,
        bathrooms: 4
      },
      location: {
        state: "Telangana",
        city: "Hyderabad",
        address: "Jubilee Hills"
      },
      images: [{
        url: "https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=400"
      }],
      type: "villa",
      status: "for-sale",
      isFeatured: true,
      isActive: true,
      views: 200,
      favorites: [],
      createdAt: new Date()
    },
    {
      _id: 4,
      title: "Commercial Space in Hitech City",
      description: "Prime commercial property with high footfall, perfect for retail or office use.",
      price: 25000000,
      features: {
        area: 2000,
        areaUnit: "sq.ft",
        bedrooms: 0,
        bathrooms: 2
      },
      location: {
        state: "Telangana",
        city: "Hyderabad",
        address: "Hitech City"
      },
      images: [{
        url: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=400"
      }],
      type: "commercial",
      status: "for-sale",
      isFeatured: false,
      isActive: true,
      views: 80,
      favorites: [],
      createdAt: new Date()
    },
    {
      _id: 5,
      title: "2BHK Apartment for Rent in Gachibowli",
      description: "Fully furnished apartment with modern amenities, perfect for working professionals.",
      price: 25000,
      features: {
        area: 1100,
        areaUnit: "sq.ft",
        bedrooms: 2,
        bathrooms: 2
      },
      location: {
        state: "Telangana",
        city: "Hyderabad",
        address: "Gachibowli"
      },
      images: [{
        url: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=400"
      }],
      type: "apartment",
      status: "for-rent",
      isFeatured: true,
      isActive: true,
      views: 95,
      favorites: [],
      createdAt: new Date()
    },
    {
      _id: 6,
      title: "3BHK Independent House in Madhapur",
      description: "Spacious independent house with garden and parking, ideal for families.",
      price: 9500000,
      features: {
        area: 2800,
        areaUnit: "sq.ft",
        bedrooms: 3,
        bathrooms: 3
      },
      location: {
        state: "Telangana",
        city: "Hyderabad",
        address: "Madhapur"
      },
      images: [{
        url: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=400"
      }],
      type: "house",
      status: "for-sale",
      isFeatured: false,
      isActive: true,
      views: 110,
      favorites: [],
      createdAt: new Date()
    }
  ];

  // Load properties with sample data
  const loadProperties = useCallback(async (filters = {}) => {
    try {
      setLoading(true);
      setError(null);
      
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 500));
      
      // Apply filters to sample data
      let filteredData = [...sampleProperties];
      
      if (filters.type) {
        filteredData = filteredData.filter(prop => prop.type === filters.type);
      }
      
      if (filters.status) {
        filteredData = filteredData.filter(prop => prop.status === filters.status);
      }
      
      if (filters.city) {
        filteredData = filteredData.filter(prop => 
          prop.location.city.toLowerCase().includes(filters.city.toLowerCase())
        );
      }
      
      if (filters.minPrice) {
        filteredData = filteredData.filter(prop => prop.price >= filters.minPrice);
      }
      
      if (filters.maxPrice) {
        filteredData = filteredData.filter(prop => prop.price <= filters.maxPrice);
      }
      
      setProperties(filteredData);
      setFilteredProperties(filteredData);
      setTotalPages(Math.ceil(filteredData.length / 12));
      setTotalProperties(filteredData.length);
    } catch (error) {
      console.error('Error loading properties:', error);
      setError('Failed to load properties. Please try again.');
    } finally {
      setLoading(false);
    }
  }, []);

  // Load properties on component mount
  useEffect(() => {
    loadProperties();
  }, [loadProperties]);

  // Check if user can add listings
  const canAddListing = userRole === 'admin' || userRole === 'seller';

  // Handle search
  const handleSearch = (searchParams) => {
    loadProperties(searchParams);
  };

  // Handle view mode change
  const handleViewModeChange = (mode) => {
    setViewMode(mode);
  };

  // Handle sort change
  const handleSortChange = (sortType) => {
    setSortBy(sortType);
    let sortedProperties = [...filteredProperties];
    
    switch (sortType) {
      case 'newest':
        sortedProperties.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
        break;
      case 'oldest':
        sortedProperties.sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt));
        break;
      case 'price-low':
        sortedProperties.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        sortedProperties.sort((a, b) => b.price - a.price);
        break;
      case 'area-low':
        sortedProperties.sort((a, b) => a.features.area - b.features.area);
        break;
      case 'area-high':
        sortedProperties.sort((a, b) => b.features.area - a.features.area);
        break;
      default:
        break;
    }
    
    setFilteredProperties(sortedProperties);
  };

  // Handle add listing
  const handleAddListing = (newProperty) => {
    const propertyWithId = {
      ...newProperty,
      _id: Date.now(),
      createdAt: new Date(),
      views: 0,
      favorites: [],
      isActive: true
    };
    
    setProperties(prev => [propertyWithId, ...prev]);
    setFilteredProperties(prev => [propertyWithId, ...prev]);
    setShowAddListing(false);
  };

  // Handle favorite toggle
  const handleFavoriteToggle = (propertyId) => {
    setFavorites(prev => 
      prev.includes(propertyId) 
        ? prev.filter(id => id !== propertyId)
        : [...prev, propertyId]
    );
  };

  if (loading) {
    return (
      <div className="loading-container">
        <div className="loading-spinner"></div>
        <p>Loading properties...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="error-container">
        <div className="error-content">
          <h3>Error Loading Properties</h3>
          <p>{error}</p>
          <button onClick={() => loadProperties()} className="retry-btn">
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="property-listing-container">
      {/* Search and Filter Section */}
      <PropertySearchSimple onSearch={handleSearch} />

      {/* Results Header */}
      <div className="results-header">
        <div className="results-info">
          <h3>Property Listings</h3>
          <p>{totalProperties} properties found</p>
        </div>
        
        <div className="results-controls">
          {/* Enhanced Add Listing Button */}
          {canAddListing && (
            <button 
              className="add-listing-btn"
              onClick={() => setShowAddListing(true)}
              title="Add new property listing"
            >
              <FaPlus />
              <span>Add Listing</span>
              <div className="btn-glow"></div>
            </button>
          )}

          {/* View Mode Toggle */}
          <div className="view-mode-toggle">
            <button 
              className={`view-btn ${viewMode === 'grid' ? 'active' : ''}`}
              onClick={() => handleViewModeChange('grid')}
            >
              <FaFilter />
              Grid
            </button>
            <button 
              className={`view-btn ${viewMode === 'list' ? 'active' : ''}`}
              onClick={() => handleViewModeChange('list')}
            >
              <FaSort />
              List
            </button>
          </div>

          {/* Sort Options */}
          <div className="sort-controls">
            <select 
              value={sortBy} 
              onChange={(e) => handleSortChange(e.target.value)}
              className="sort-select"
            >
              <option value="newest">Newest First</option>
              <option value="oldest">Oldest First</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="area-low">Area: Low to High</option>
              <option value="area-high">Area: High to Low</option>
            </select>
          </div>

          {/* Filter Toggle */}
          <button 
            className={`filter-toggle ${showFilters ? 'active' : ''}`}
            onClick={() => setShowFilters(!showFilters)}
          >
            <FaFilter />
            Filters
          </button>
        </div>
      </div>

      {/* Results Stats */}
      <div className="results-stats">
        <div className="stat-item">
          <FaMapMarkerAlt />
          <span>Verified Locations</span>
        </div>
        <div className="stat-item">
          <FaFilter />
          <span>Smart Filters</span>
        </div>
        <div className="stat-item">
          <FaHeart />
          <span>Save Favorites</span>
        </div>
      </div>

      {/* Property Grid/List */}
      <div className={`property-grid ${viewMode === 'list' ? 'list-view' : ''}`}>
        {filteredProperties.map(property => (
          <PropertyCardSimple
            key={property._id}
            property={property}
            isFavorite={favorites.includes(property._id)}
            onFavoriteToggle={() => handleFavoriteToggle(property._id)}
            viewMode={viewMode}
          />
        ))}
      </div>

      {/* No Results */}
      {filteredProperties.length === 0 && (
        <div className="no-results">
          <div className="no-results-content">
            <h3>No Properties Found</h3>
            <p>Try adjusting your search criteria or browse all properties</p>
            <button 
              className="browse-all-btn"
              onClick={() => {
                setFilteredProperties(properties);
                setTotalProperties(properties.length);
              }}
            >
              Browse All Properties
            </button>
          </div>
        </div>
      )}

      {/* Add Listing Modal */}
      {showAddListing && (
        <AddListing
          onClose={() => setShowAddListing(false)}
          onSave={handleAddListing}
        />
      )}
    </div>
  );
};

export default PropertyListing; 