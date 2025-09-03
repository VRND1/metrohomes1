import React, { useState } from 'react';
import { FaMapMarkerAlt, FaBed, FaBath, FaRulerCombined, FaCompass, FaHeart, FaPhone, FaEye } from 'react-icons/fa';
import '../styles/PropertyCard.css';

const PropertyCard = ({ property }) => {
  const [isSaved, setIsSaved] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  const {
    id,
    title,
    description,
    price,
    area,
    areaUnit,
    bedrooms,
    bathrooms,
    facing,
    location,
    image,
    features,
    propertyType,
    isVerified = true,
    isPremium = false
  } = property;

  const formatPrice = (price) => {
    if (price >= 10000000) {
      return `₹${(price / 10000000).toFixed(1)} Cr`;
    } else if (price >= 100000) {
      return `₹${(price / 100000).toFixed(1)} L`;
    } else {
      return `₹${price.toLocaleString()}`;
    }
  };

  const getFacingIcon = (facing) => {
    const facingMap = {
      'North': '↑',
      'South': '↓', 
      'East': '→',
      'West': '←',
      'North-East': '↗',
      'South-East': '↘',
      'North-West': '↖',
      'South-West': '↙'
    };
    return facingMap[facing] || '•';
  };

  const handleSave = (e) => {
    e.stopPropagation();
    setIsSaved(!isSaved);
  };

  const handleContact = (e) => {
    e.stopPropagation();
    // Handle contact action
    console.log('Contact agent for property:', id);
  };

  const handleViewDetails = (e) => {
    e.stopPropagation();
    // Handle view details action
    console.log('View details for property:', id);
  };

  return (
    <div 
      className={`property-card ${isPremium ? 'premium' : ''} ${isHovered ? 'hovered' : ''}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Property Image */}
      <div className="property-image-container">
        <img src={image} alt={title} className="property-image" />
        
        {/* Premium Badge */}
        {isPremium && (
          <div className="premium-badge">
            <span>⭐ Premium</span>
          </div>
        )}

        {/* Verified Badge */}
        {isVerified && (
          <div className="verified-badge">
            <span>✓ Verified</span>
          </div>
        )}

        {/* Save Button */}
        <button 
          className={`save-btn ${isSaved ? 'saved' : ''}`}
          onClick={handleSave}
        >
          <FaHeart />
        </button>

        {/* Price Tag */}
        <div className="price-tag">
          <span className="price">{formatPrice(price)}</span>
          <span className="price-unit">/sq.ft</span>
        </div>
      </div>

      {/* Property Content */}
      <div className="property-content">
        {/* Location Hierarchy */}
        <div className="location-hierarchy">
          <FaMapMarkerAlt className="location-icon" />
          <div className="location-text">
            <span className="area">{location.area}</span>
            <span className="city-state">{location.city}, {location.state}</span>
          </div>
        </div>

        {/* Property Title */}
        <h3 className="property-title">{title}</h3>
        
        {/* Short Description */}
        <p className="property-description">{description}</p>

        {/* Property Details */}
        <div className="property-details">
          <div className="detail-item">
            <FaBed className="detail-icon" />
            <span>{bedrooms} Beds</span>
          </div>
          <div className="detail-item">
            <FaBath className="detail-icon" />
            <span>{bathrooms} Baths</span>
          </div>
          <div className="detail-item">
            <FaRulerCombined className="detail-icon" />
            <span>{area} {areaUnit}</span>
          </div>
          <div className="detail-item">
            <FaCompass className="detail-icon" />
            <span>{getFacingIcon(facing)} {facing}</span>
          </div>
        </div>

        {/* Property Type */}
        <div className="property-type">
          <span className="type-badge">{propertyType}</span>
        </div>

        {/* Features */}
        {features && features.length > 0 && (
          <div className="property-features">
            {features.slice(0, 3).map((feature, index) => (
              <span key={index} className="feature-tag">{feature}</span>
            ))}
            {features.length > 3 && (
              <span className="feature-more">+{features.length - 3} more</span>
            )}
          </div>
        )}

        {/* Quick Actions */}
        <div className="property-actions">
          <button className="action-btn view-btn" onClick={handleViewDetails}>
            <FaEye /> View Details
          </button>
          <button className="action-btn contact-btn" onClick={handleContact}>
            <FaPhone /> Contact
          </button>
        </div>
      </div>
    </div>
  );
};

export default PropertyCard; 