import React, { useState } from 'react';
import { FaMapMarkerAlt, FaBed, FaBath, FaRulerCombined, FaHeart, FaPhone, FaEye, FaTag, FaHome, FaStar } from 'react-icons/fa';
import '../styles/PropertyCardSimple.css';

const PropertyCardSimple = ({ property }) => {
  const [isSaved, setIsSaved] = useState(false);
  const [imageError, setImageError] = useState(false);

  const formatPrice = (price) => {
    if (price >= 10000000) {
      return `₹${(price / 10000000).toFixed(1)} Cr`;
    } else if (price >= 100000) {
      return `₹${(price / 100000).toFixed(1)} L`;
    } else {
      return `₹${price.toLocaleString()}`;
    }
  };

  const formatPricePerSqFt = (price, area) => {
    if (area && area > 0) {
      const pricePerSqFt = Math.round(price / area);
      return `₹${pricePerSqFt.toLocaleString()}/sq.ft`;
    }
    return '';
  };

  const formatArea = (area, areaUnit) => {
    if (areaUnit === 'sq.yards') {
      return `${area} sq.yds`;
    } else if (areaUnit === 'sq.ft') {
      return `${area} sq.ft`;
    }
    return `${area} ${areaUnit}`;
  };

  const handleSave = (e) => {
    e.stopPropagation();
    setIsSaved(!isSaved);
  };

  const handleContact = (e) => {
    e.stopPropagation();
    alert(`Contact agent for: ${property.title}`);
  };

  const handleViewDetails = (e) => {
    e.stopPropagation();
    alert(`View details for: ${property.title}`);
  };

  const handleImageError = () => {
    setImageError(true);
  };

  // Fallback image URL
  const fallbackImage = "https://images.unsplash.com/photo-1560185008-5b86e4f96337?w=600&h=400&fit=crop&crop=center";

  return (
    <div className="property-card">
      <div className="property-image-container">
        <img 
          src={imageError ? fallbackImage : property.image} 
          alt={property.title} 
          className="property-image"
          onError={handleImageError}
        />
        
        {/* Premium Badge */}
        {property.isPremium && (
          <div className="premium-badge">
            <FaStar /> Premium
          </div>
        )}

        {/* Verified Badge */}
        {property.isVerified && (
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
          <div className="price-main">{formatPrice(property.price)}</div>
          {property.area && (
            <div className="price-per-unit">
              {formatPricePerSqFt(property.price, property.area)}
            </div>
          )}
        </div>

        {/* Property Type Badge */}
        <div className="property-type-badge">
          <FaHome />
          <span>{property.propertyType}</span>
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
          {property.bedrooms > 0 && (
            <div className="detail-item">
              <FaBed className="detail-icon" />
              <span>{property.bedrooms} Beds</span>
            </div>
          )}
          {property.bathrooms > 0 && (
            <div className="detail-item">
              <FaBath className="detail-icon" />
              <span>{property.bathrooms} Baths</span>
            </div>
          )}
          <div className="detail-item">
            <FaRulerCombined className="detail-icon" />
            <span>{formatArea(property.area, property.areaUnit)}</span>
          </div>
          {property.facing && (
            <div className="detail-item">
              <FaTag className="detail-icon" />
              <span>{property.facing} Facing</span>
            </div>
          )}
        </div>

        {/* Property Features */}
        {property.features && property.features.length > 0 && (
          <div className="property-features">
            <div className="features-title">Key Features:</div>
            <div className="features-list">
              {property.features.slice(0, 3).map((feature, index) => (
                <span key={index} className="feature-tag">{feature}</span>
              ))}
              {property.features.length > 3 && (
                <span className="feature-tag more-features">+{property.features.length - 3} more</span>
              )}
            </div>
          </div>
        )}

        {/* Property Type */}
        <div className="property-type">
          <span className="type-badge">{property.propertyType}</span>
        </div>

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

export default PropertyCardSimple; 