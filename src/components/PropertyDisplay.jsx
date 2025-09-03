import React, { useState, useEffect, useMemo } from 'react';
import { FaMapMarkerAlt, FaBed, FaBath, FaRulerCombined, FaPhone, FaEye } from 'react-icons/fa';
import '../styles/PropertyDisplay.css';

const PropertyDisplay = ({ onClose, properties: propProperties, isSearchResults = false }) => {
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedProperty, setSelectedProperty] = useState(null);

  // Sample property data for sale
  const sampleProperties = useMemo(() => [
    {
      id: 1,
      title: "Luxury 3BHK Villa in Gachibowli",
      description: "Beautiful independent villa with modern amenities, swimming pool, and garden. Perfect for families seeking luxury living.",
      price: 8500000,
      area: 2500,
      areaUnit: "sq.ft",
      bedrooms: 3,
      bathrooms: 3,
      facing: "North-East",
      location: {
        state: "Telangana",
        city: "Hyderabad",
        area: "Gachibowli"
      },
      image: "https://images.unsplash.com/photo-1560185008-5b86e4f96337?w=400",
      features: ["Swimming Pool", "Garden", "Parking", "Security", "24/7 Water"],
      propertyType: "Independent Villas",
      isVerified: true,
      isPremium: true,
      pricePerSqFt: 3400
    },
    {
      id: 2,
      title: "Modern 2BHK Apartment in Banjara Hills",
      description: "Contemporary apartment with stunning city views, modular kitchen, and premium finishes.",
      price: 6500000,
      area: 1200,
      areaUnit: "sq.ft",
      bedrooms: 2,
      bathrooms: 2,
      facing: "South",
      location: {
        state: "Telangana",
        city: "Hyderabad",
        area: "Banjara Hills"
      },
      image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=400",
      features: ["Balcony", "Modular Kitchen", "Lift", "Power Backup"],
      propertyType: "Apartment",
      isVerified: true,
      isPremium: false,
      pricePerSqFt: 5417
    },
    {
      id: 3,
      title: "Premium 4BHK Villa in Jubilee Hills",
      description: "Spacious villa with servant quarters, home theater, and landscaped garden. Ideal for large families.",
      price: 12000000,
      area: 3500,
      areaUnit: "sq.ft",
      bedrooms: 4,
      bathrooms: 4,
      facing: "North",
      location: {
        state: "Telangana",
        city: "Hyderabad",
        area: "Jubilee Hills"
      },
      image: "https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=400",
      features: ["Servant Quarters", "Home Theater", "Gym", "Garden"],
      propertyType: "Independent Villas",
      isVerified: true,
      isPremium: true,
      pricePerSqFt: 3429
    },
    {
      id: 4,
      title: "Commercial Space in Hitech City",
      description: "Prime commercial property with high footfall, perfect for retail or office use.",
      price: 25000000,
      area: 2000,
      areaUnit: "sq.ft",
      bedrooms: 0,
      bathrooms: 2,
      facing: "East",
      location: {
        state: "Telangana",
        city: "Hyderabad",
        area: "Hitech City"
      },
      image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=400",
      features: ["High Footfall", "Parking", "Security", "24/7 Access"],
      propertyType: "Commercial",
      isVerified: true,
      isPremium: false,
      pricePerSqFt: 12500
    },
    {
      id: 5,
      title: "Gated Community Villa in Whitefield",
      description: "Secure gated community villa with all modern amenities and 24/7 security.",
      price: 9500000,
      area: 2800,
      areaUnit: "sq.ft",
      bedrooms: 3,
      bathrooms: 3,
      facing: "South-East",
      location: {
        state: "Karnataka",
        city: "Bangalore",
        area: "Whitefield"
      },
      image: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=400",
      features: ["Gated Community", "Security", "Clubhouse", "Garden"],
      propertyType: "Gated Community",
      isVerified: true,
      isPremium: true,
      pricePerSqFt: 3393
    },
    {
      id: 6,
      title: "Residential Plot in Madhapur",
      description: "Prime residential plot with excellent connectivity and future development potential.",
      price: 35000000,
      area: 500,
      areaUnit: "sq.yards",
      bedrooms: 0,
      bathrooms: 0,
      facing: "North-West",
      location: {
        state: "Telangana",
        city: "Hyderabad",
        area: "Madhapur"
      },
      image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=400",
      features: ["Prime Location", "Good Connectivity", "Future Potential"],
      propertyType: "Plot",
      isVerified: true,
      isPremium: false,
      pricePerSqFt: 70000
    }
  ], []);

  useEffect(() => {
    if (propProperties && propProperties.length > 0) {
      // Use provided properties (for search results)
      setProperties(propProperties);
      setLoading(false);
    } else {
      // Use sample properties (for default display)
      setTimeout(() => {
        setProperties(sampleProperties);
        setLoading(false);
      }, 1000);
    }
  }, [propProperties, sampleProperties]);

  const formatPrice = (price) => {
    if (price >= 10000000) {
      return `₹${(price / 10000000).toFixed(1)} Cr`;
    } else if (price >= 100000) {
      return `₹${(price / 100000).toFixed(1)} L`;
    } else {
      return `₹${price.toLocaleString()}`;
    }
  };

  const handlePropertyClick = (property) => {
    setSelectedProperty(property);
  };

  const handleCloseModal = () => {
    setSelectedProperty(null);
  };

  const handleContact = (e, property) => {
    e.stopPropagation();
    alert(`Contact agent for: ${property.title}\nPhone: +91 98765 43210\nEmail: agent@properties.com`);
  };

  if (loading) {
    return (
      <div className="property-display-overlay">
        <div className="loading-container">
          <div className="loading-spinner"></div>
          <p>Loading properties...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="property-display-overlay">
      <div className="property-display-container">
        {/* Header */}
        <div className="property-display-header">
          <h2>{isSearchResults ? 'Search Results' : 'Properties for Sale'}</h2>
          <p>{isSearchResults ? 'Properties matching your search criteria' : 'Discover your perfect home with detailed pricing and specifications'}</p>
          {isSearchResults && (
            <button className="close-btn" onClick={onClose}>
              ×
            </button>
          )}
        </div>

        {/* Properties Grid */}
        <div className="properties-grid">
          {properties.map(property => (
            <div 
              key={property.id} 
              className="property-card"
              onClick={() => handlePropertyClick(property)}
            >
              <div className="property-image-container">
                <img src={property.image} alt={property.title} className="property-image" />
                
                {/* Premium Badge */}
                {property.isPremium && (
                  <div className="premium-badge">
                    <span>⭐ Premium</span>
                  </div>
                )}

                {/* Verified Badge */}
                {property.isVerified && (
                  <div className="verified-badge">
                    <span>✓ Verified</span>
                  </div>
                )}

                {/* Price Tag */}
                <div className="price-tag">
                  <span className="price">{formatPrice(property.price)}</span>
                  <span className="price-per-sqft">₹{property.pricePerSqFt.toLocaleString()}/sq.ft</span>
                </div>
              </div>

              <div className="property-content">
                {/* Location */}
                <div className="location-info">
                  <FaMapMarkerAlt className="location-icon" />
                  <span>{property.location.area}, {property.location.city}</span>
                </div>

                {/* Property Title */}
                <h3 className="property-title">{property.title}</h3>
                
                {/* Short Description */}
                <p className="property-description">{property.description}</p>

                {/* Property Details */}
                <div className="property-details">
                  <div className="detail-item">
                    <FaBed className="detail-icon" />
                    <span>{property.bedrooms} Beds</span>
                  </div>
                  <div className="detail-item">
                    <FaBath className="detail-icon" />
                    <span>{property.bathrooms} Baths</span>
                  </div>
                  <div className="detail-item">
                    <FaRulerCombined className="detail-icon" />
                    <span>{property.area} {property.areaUnit}</span>
                  </div>
                </div>

                {/* Property Type */}
                <div className="property-type">
                  <span className="type-badge">{property.propertyType}</span>
                </div>

                {/* Quick Actions */}
                <div className="property-actions">
                  <button className="action-btn view-btn">
                    <FaEye /> View Details
                  </button>
                  <button 
                    className="action-btn contact-btn"
                    onClick={(e) => handleContact(e, property)}
                  >
                    <FaPhone /> Contact
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Property Details Modal */}
        {selectedProperty && (
          <div className="modal-overlay" onClick={handleCloseModal}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
              <button className="modal-close-btn" onClick={handleCloseModal}>×</button>
              
              <div className="modal-header">
                <h3>{selectedProperty.title}</h3>
                <div className="modal-price">
                  <span className="main-price">{formatPrice(selectedProperty.price)}</span>
                  <span className="price-per-sqft">₹{selectedProperty.pricePerSqFt.toLocaleString()}/sq.ft</span>
                </div>
              </div>

              <div className="modal-body">
                <div className="modal-image">
                  <img src={selectedProperty.image} alt={selectedProperty.title} />
                </div>
                
                <div className="modal-details">
                  <div className="detail-row">
                    <span className="detail-label">Location:</span>
                    <span className="detail-value">{selectedProperty.location.area}, {selectedProperty.location.city}, {selectedProperty.location.state}</span>
                  </div>
                  <div className="detail-row">
                    <span className="detail-label">Property Type:</span>
                    <span className="detail-value">{selectedProperty.propertyType}</span>
                  </div>
                  <div className="detail-row">
                    <span className="detail-label">Area:</span>
                    <span className="detail-value">{selectedProperty.area} {selectedProperty.areaUnit}</span>
                  </div>
                  <div className="detail-row">
                    <span className="detail-label">Bedrooms:</span>
                    <span className="detail-value">{selectedProperty.bedrooms}</span>
                  </div>
                  <div className="detail-row">
                    <span className="detail-label">Bathrooms:</span>
                    <span className="detail-value">{selectedProperty.bathrooms}</span>
                  </div>
                  <div className="detail-row">
                    <span className="detail-label">Facing:</span>
                    <span className="detail-value">{selectedProperty.facing}</span>
                  </div>
                  <div className="detail-row">
                    <span className="detail-label">Price per sq.ft:</span>
                    <span className="detail-value">₹{selectedProperty.pricePerSqFt.toLocaleString()}</span>
                  </div>
                  
                  <div className="features-section">
                    <h4>Features:</h4>
                    <div className="features-grid">
                      {selectedProperty.features.map((feature, index) => (
                        <span key={index} className="feature-tag">{feature}</span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="modal-actions">
                <button className="modal-btn contact-btn" onClick={(e) => handleContact(e, selectedProperty)}>
                  <FaPhone /> Contact Agent
                </button>
                <button className="modal-btn schedule-btn">
                  <FaEye /> Schedule Visit
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default PropertyDisplay; 