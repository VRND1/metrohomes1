import React, { useState } from "react";
import "./Rentpage.css";
import { FaSearch, FaMapMarkerAlt, FaHome, FaMoneyBillWave, FaCalendarAlt, FaHeart, FaPhone, FaEye } from "react-icons/fa";

const RentPage = () => {
  const [selectedLocation, setSelectedLocation] = useState("");
  const [selectedType, setSelectedType] = useState("");
  const [rentRange, setRentRange] = useState("");
  const [duration, setDuration] = useState("");
  const [showProperties, setShowProperties] = useState(false);
  const [savedProperties, setSavedProperties] = useState([]);

  // Sample rental property data
  const rentalProperties = [
    {
      id: 1,
      title: "Modern 2BHK Apartment",
      location: "Hyderabad",
      type: "2 BHK",
      rent: "₹25,000/month",
      area: "1200 sq ft",
      bedrooms: 2,
      bathrooms: 2,
      duration: "1 Year",
      image: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=400&h=300&fit=crop",
      description: "Fully furnished apartment with modern amenities"
    },
    {
      id: 2,
      title: "Luxury 3BHK Villa",
      location: "Bangalore",
      type: "3 BHK",
      rent: "₹45,000/month",
      area: "1800 sq ft",
      bedrooms: 3,
      bathrooms: 3,
      duration: "2 Years",
      image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=400&h=300&fit=crop",
      description: "Spacious villa with garden and parking"
    },
    {
      id: 3,
      title: "Cozy 1BHK Flat",
      location: "Mumbai",
      type: "1 BHK",
      rent: "₹18,000/month",
      area: "800 sq ft",
      bedrooms: 1,
      bathrooms: 1,
      duration: "6 Months",
      image: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=400&h=300&fit=crop",
      description: "Perfect for singles or couples"
    },
    {
      id: 4,
      title: "Premium 4BHK House",
      location: "Delhi",
      type: "4+ BHK",
      rent: "₹65,000/month",
      area: "2500 sq ft",
      bedrooms: 4,
      bathrooms: 4,
      duration: "1 Year",
      image: "https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=400&h=300&fit=crop",
      description: "Large family home with all amenities"
    },
    {
      id: 5,
      title: "Studio Apartment",
      location: "Chennai",
      type: "1 BHK",
      rent: "₹12,000/month",
      area: "600 sq ft",
      bedrooms: 1,
      bathrooms: 1,
      duration: "Short Term",
      image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=400&h=300&fit=crop",
      description: "Compact and well-maintained studio"
    },
    {
      id: 6,
      title: "Independent House",
      location: "Hyderabad",
      type: "Independent House",
      rent: "₹35,000/month",
      area: "1500 sq ft",
      bedrooms: 3,
      bathrooms: 2,
      duration: "1 Year",
      image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=400&h=300&fit=crop",
      description: "Peaceful independent house with garden"
    }
  ];

  const handleSearch = () => {
    if (!selectedLocation || !selectedType || !rentRange || !duration) {
      alert("Please select all fields before searching.");
      return;
    }
    setShowProperties(true);
  };

  const handleSaveProperty = (propertyId) => {
    if (savedProperties.includes(propertyId)) {
      setSavedProperties(savedProperties.filter(id => id !== propertyId));
    } else {
      setSavedProperties([...savedProperties, propertyId]);
    }
  };

  const handleContact = (property) => {
    alert(`Contacting for ${property.title} in ${property.location}. Our team will reach out to you soon!`);
  };

  const handleViewDetails = (property) => {
    alert(`Viewing details for ${property.title}. Redirecting to detailed page...`);
  };

  const filteredProperties = rentalProperties.filter(property => {
    if (selectedLocation && property.location !== selectedLocation) return false;
    if (selectedType && property.type !== selectedType) return false;
    return true;
  });

  return (
    <div className="rent-page">
      <div className="rent-hero-section">
        <div className="rent-hero-content">
          <h1>Find Your Perfect Rental Home</h1>
          <p>Discover thousands of verified rental properties across India</p>
          
          <div className="search-container">
            <div className="search-filters">
              <div className="filter-group">
                <FaMapMarkerAlt className="filter-icon" />
                <select 
                  value={selectedLocation} 
                  onChange={(e) => setSelectedLocation(e.target.value)}
                  className="filter-select"
                >
                  <option value="">Select Location</option>
                  <option value="Hyderabad">Hyderabad</option>
                  <option value="Bangalore">Bangalore</option>
                  <option value="Mumbai">Mumbai</option>
                  <option value="Delhi">Delhi</option>
                  <option value="Chennai">Chennai</option>
                </select>
              </div>

              <div className="filter-group">
                <FaHome className="filter-icon" />
                <select 
                  value={selectedType} 
                  onChange={(e) => setSelectedType(e.target.value)}
                  className="filter-select"
                >
                  <option value="">Property Type</option>
                  <option value="1 BHK">1 BHK</option>
                  <option value="2 BHK">2 BHK</option>
                  <option value="3 BHK">3 BHK</option>
                  <option value="4+ BHK">4+ BHK</option>
                  <option value="Villa">Villa</option>
                  <option value="Independent House">Independent House</option>
                </select>
              </div>

              <div className="filter-group">
                <FaMoneyBillWave className="filter-icon" />
                <select 
                  value={rentRange} 
                  onChange={(e) => setRentRange(e.target.value)}
                  className="filter-select"
                >
                  <option value="">Rent Range</option>
                  <option value="Under 10K">Under ₹10,000</option>
                  <option value="10K-20K">₹10,000 - ₹20,000</option>
                  <option value="20K-50K">₹20,000 - ₹50,000</option>
                  <option value="50K-1L">₹50,000 - ₹1,00,000</option>
                  <option value="1L+">₹1,00,000+</option>
                </select>
              </div>

              <div className="filter-group">
                <FaCalendarAlt className="filter-icon" />
                <select 
                  value={duration} 
                  onChange={(e) => setDuration(e.target.value)}
                  className="filter-select"
                >
                  <option value="">Rental Duration</option>
                  <option value="Short Term">Short Term (1-6 months)</option>
                  <option value="Long Term">Long Term (6+ months)</option>
                  <option value="1 Year">1 Year</option>
                  <option value="2 Years">2 Years</option>
                  <option value="3+ Years">3+ Years</option>
                </select>
              </div>

              <button className="search-btn" onClick={handleSearch}>
                <FaSearch /> Search Rentals
              </button>
            </div>
          </div>
        </div>
      </div>

      {showProperties && (
        <div className="properties-section">
          <div className="properties-header">
            <h2>Rental Properties Found</h2>
            <p>{filteredProperties.length} rental properties available</p>
          </div>
          
          <div className="properties-grid">
            {filteredProperties.map(property => (
              <div key={property.id} className="property-card">
                <div className="property-image">
                  <img src={property.image} alt={property.title} />
                  <button 
                    className={`save-btn ${savedProperties.includes(property.id) ? 'saved' : ''}`}
                    onClick={() => handleSaveProperty(property.id)}
                  >
                    <FaHeart />
                  </button>
                </div>
                
                <div className="property-content">
                  <h3>{property.title}</h3>
                  <p className="property-location">
                    <FaMapMarkerAlt /> {property.location}
                  </p>
                  <p className="property-description">{property.description}</p>
                  
                  <div className="property-details">
                    <span className="detail">
                      <FaHome /> {property.bedrooms} Beds
                    </span>
                    <span className="detail">
                      🚿 {property.bathrooms} Baths
                    </span>
                    <span className="detail">
                      📏 {property.area}
                    </span>
                    <span className="detail">
                      <FaCalendarAlt /> {property.duration}
                    </span>
                  </div>
                  
                  <div className="property-price">
                    <h4>{property.rent}</h4>
                  </div>
                  
                  <div className="property-actions">
                    <button 
                      className="action-btn view-btn"
                      onClick={() => handleViewDetails(property)}
                    >
                      <FaEye /> View Details
                    </button>
                    <button 
                      className="action-btn contact-btn"
                      onClick={() => handleContact(property)}
                    >
                      <FaPhone /> Contact
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {!showProperties && (
        <>
          <div className="features-section">
            <h2>Why Rent with Metro Homes?</h2>
            <div className="features-grid">
              <div className="feature-card">
                <div className="feature-icon">🔍</div>
                <h3>Verified Properties</h3>
                <p>All rental properties are verified and inspected for quality and safety.</p>
              </div>
              <div className="feature-card">
                <div className="feature-icon">📋</div>
                <h3>Easy Documentation</h3>
                <p>Streamlined rental process with minimal documentation requirements.</p>
              </div>
              <div className="feature-card">
                <div className="feature-icon">🛡️</div>
                <h3>Secure Deposits</h3>
                <p>Safe and secure deposit handling with proper legal agreements.</p>
              </div>
              <div className="feature-card">
                <div className="feature-icon">🔧</div>
                <h3>Maintenance Support</h3>
                <p>24/7 maintenance support for all rental properties.</p>
              </div>
            </div>
          </div>

          <div className="rental-process">
            <h2>How to Rent with Us</h2>
            <div className="process-steps">
              <div className="step">
                <div className="step-number">1</div>
                <h3>Search Properties</h3>
                <p>Browse through our extensive collection of rental properties</p>
              </div>
              <div className="step">
                <div className="step-number">2</div>
                <h3>Schedule Visit</h3>
                <p>Book a property visit with our verified agents</p>
              </div>
              <div className="step">
                <div className="step-number">3</div>
                <h3>Complete Documentation</h3>
                <p>Submit required documents and complete verification</p>
              </div>
              <div className="step">
                <div className="step-number">4</div>
                <h3>Move In</h3>
                <p>Sign agreement and move into your new home</p>
              </div>
            </div>
          </div>

          <div className="stats-section">
            <div className="stats-grid">
              <div className="stat-item">
                <h3>5,000+</h3>
                <p>Rental Properties</p>
              </div>
              <div className="stat-item">
                <h3>2,000+</h3>
                <p>Happy Tenants</p>
              </div>
              <div className="stat-item">
                <h3>30+</h3>
                <p>Cities Covered</p>
              </div>
              <div className="stat-item">
                <h3>24/7</h3>
                <p>Support Available</p>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default RentPage;
