import React, { useState } from "react";
import "./Buypage.css";
import { FaSearch, FaMapMarkerAlt, FaHome, FaMoneyBillWave, FaHeart, FaPhone, FaEye } from "react-icons/fa";

const BuyPage = () => {
  const [selectedLocation, setSelectedLocation] = useState("");
  const [selectedType, setSelectedType] = useState("");
  const [priceRange, setPriceRange] = useState("");
  const [showProperties, setShowProperties] = useState(false);
  const [savedProperties, setSavedProperties] = useState([]);

  // Sample property data
  const properties = [
    {
      id: 1,
      title: "Luxury 3BHK Apartment",
      location: "Hyderabad",
      type: "Apartment",
      price: "₹1.2 Crores",
      area: "1500 sq ft",
      bedrooms: 3,
      bathrooms: 2,
      image: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=400&h=300&fit=crop",
      description: "Beautiful apartment with modern amenities and great location"
    },
    {
      id: 2,
      title: "Independent Villa",
      location: "Bangalore",
      type: "Villa",
      price: "₹2.5 Crores",
      area: "2500 sq ft",
      bedrooms: 4,
      bathrooms: 3,
      image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=400&h=300&fit=crop",
      description: "Spacious villa with garden and parking space"
    },
    {
      id: 3,
      title: "Modern 2BHK Flat",
      location: "Mumbai",
      type: "Apartment",
      price: "₹85 Lakhs",
      area: "1200 sq ft",
      bedrooms: 2,
      bathrooms: 2,
      image: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=400&h=300&fit=crop",
      description: "Well-maintained apartment in prime location"
    },
    {
      id: 4,
      title: "Commercial Space",
      location: "Delhi",
      type: "Commercial",
      price: "₹3.2 Crores",
      area: "3000 sq ft",
      bedrooms: 0,
      bathrooms: 2,
      image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=400&h=300&fit=crop",
      description: "Prime commercial space with high footfall"
    },
    {
      id: 5,
      title: "Gated Community House",
      location: "Chennai",
      type: "Independent House",
      price: "₹1.8 Crores",
      area: "2000 sq ft",
      bedrooms: 3,
      bathrooms: 3,
      image: "https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=400&h=300&fit=crop",
      description: "Secure gated community with all amenities"
    },
    {
      id: 6,
      title: "Premium Plot",
      location: "Hyderabad",
      type: "Plot",
      price: "₹75 Lakhs",
      area: "500 sq yards",
      bedrooms: 0,
      bathrooms: 0,
      image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=400&h=300&fit=crop",
      description: "Ready to build plot in prime location"
    }
  ];

  const handleSearch = () => {
    if (!selectedLocation || !selectedType || !priceRange) {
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

  const filteredProperties = properties.filter(property => {
    if (selectedLocation && property.location !== selectedLocation) return false;
    if (selectedType && property.type !== selectedType) return false;
    return true;
  });

  return (
    <div className="buy-page">
      <div className="buy-hero-section">
        <div className="buy-hero-content">
          <h1>Find Your Dream Home</h1>
          <p>Discover thousands of verified properties across India</p>
          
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
                  <option value="Apartment">Apartment</option>
                  <option value="Villa">Villa</option>
                  <option value="Independent House">Independent House</option>
                  <option value="Plot">Plot</option>
                  <option value="Commercial">Commercial</option>
                </select>
              </div>

              <div className="filter-group">
                <FaMoneyBillWave className="filter-icon" />
                <select 
                  value={priceRange} 
                  onChange={(e) => setPriceRange(e.target.value)}
                  className="filter-select"
                >
                  <option value="">Price Range</option>
                  <option value="Under 50 Lakhs">Under ₹50 Lakhs</option>
                  <option value="50 Lakhs - 1 Crore">₹50 Lakhs - ₹1 Crore</option>
                  <option value="1-2 Crores">₹1 Crore - ₹2 Crores</option>
                  <option value="2-5 Crores">₹2 Crores - ₹5 Crores</option>
                  <option value="5+ Crores">₹5 Crores+</option>
                </select>
              </div>

              <button className="search-btn" onClick={handleSearch}>
                <FaSearch /> Search Properties
              </button>
            </div>
          </div>
        </div>
      </div>

      {showProperties && (
        <div className="properties-section">
          <div className="properties-header">
            <h2>Properties Found</h2>
            <p>{filteredProperties.length} properties available</p>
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
                  </div>
                  
                  <div className="property-price">
                    <h4>{property.price}</h4>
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
            <h2>Why Choose Metro Homes?</h2>
            <div className="features-grid">
              <div className="feature-card">
                <div className="feature-icon">🏠</div>
                <h3>Verified Properties</h3>
                <p>All properties are verified by our team for authenticity and quality.</p>
              </div>
              <div className="feature-card">
                <div className="feature-icon">💰</div>
                <h3>Best Prices</h3>
                <p>Get the best deals and competitive prices on all properties.</p>
              </div>
              <div className="feature-card">
                <div className="feature-icon">🔒</div>
                <h3>Secure Transactions</h3>
                <p>Safe and secure property transactions with legal support.</p>
              </div>
              <div className="feature-card">
                <div className="feature-icon">📞</div>
                <h3>24/7 Support</h3>
                <p>Round the clock customer support for all your queries.</p>
              </div>
            </div>
          </div>

          <div className="stats-section">
            <div className="stats-grid">
              <div className="stat-item">
                <h3>10,000+</h3>
                <p>Properties Listed</p>
              </div>
              <div className="stat-item">
                <h3>5,000+</h3>
                <p>Happy Customers</p>
              </div>
              <div className="stat-item">
                <h3>50+</h3>
                <p>Cities Covered</p>
              </div>
              <div className="stat-item">
                <h3>15+</h3>
                <p>Years Experience</p>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default BuyPage;
