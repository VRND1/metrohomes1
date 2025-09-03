import React, { useState, useEffect, useMemo } from "react";
import { FaSearch, FaFilter, FaMapMarkerAlt, FaRulerCombined, FaPhone, FaHeart, FaEye, FaBed, FaBath, FaCar } from "react-icons/fa";
import "./IndependentVillas.css";

const IndependentVillas = () => {
  const [properties, setProperties] = useState([]);
  const [filteredProperties, setFilteredProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("all");
  const [priceRange, setPriceRange] = useState("all");
  const [areaRange, setAreaRange] = useState("all");
  const [bedrooms, setBedrooms] = useState("all");
  const [viewMode, setViewMode] = useState("grid");
  const [favorites, setFavorites] = useState([]);
  const [showFilters, setShowFilters] = useState(false);

  // Sample independent villa properties data
  const villaProperties = useMemo(() => [
    {
      id: 1,
      title: "Luxury 4BHK Villa in Jubilee Hills",
      description: "Stunning independent villa with modern architecture, private garden, swimming pool, and premium amenities. Perfect for luxury living with privacy and comfort.",
      price: 85000000,
      priceType: "total",
      area: 4500,
      areaUnit: "sq.ft",
      status: "for-sale",
      location: {
        city: "Hyderabad",
        area: "Jubilee Hills",
        address: "Road No. 36, Near Film Nagar"
      },
      features: ["Swimming Pool", "Private Garden", "Servant Quarters", "Home Theater", "Gym", "Security", "Parking"],
      bedrooms: 4,
      bathrooms: 4,
      parking: 3,
      image: "https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=600&h=400&fit=crop&crop=center",
      isFeatured: true,
      views: 456,
      contact: {
        phone: "+91 98765 43210",
        email: "jubilee@villas.com"
      }
    },
    {
      id: 2,
      title: "Modern 3BHK Villa in Gachibowli",
      description: "Contemporary villa with smart home features, landscaped garden, and city views. Ideal for tech professionals seeking modern luxury living.",
      price: 65000000,
      priceType: "total",
      area: 3200,
      areaUnit: "sq.ft",
      status: "for-sale",
      location: {
        city: "Hyderabad",
        area: "Gachibowli",
        address: "Near DLF Cybercity"
      },
      features: ["Smart Home", "Landscaped Garden", "City Views", "Modular Kitchen", "Security", "Parking"],
      bedrooms: 3,
      bathrooms: 3,
      parking: 2,
      image: "https://images.unsplash.com/photo-1560185008-5b86e4f96337?w=600&h=400&fit=crop&crop=center",
      isFeatured: true,
      views: 389,
      contact: {
        phone: "+91 98765 43211",
        email: "gachibowli@villas.com"
      }
    },
    {
      id: 3,
      title: "Premium 5BHK Villa in Banjara Hills",
      description: "Exclusive villa with servant quarters, home office, and extensive outdoor space. Perfect for large families seeking luxury and privacy.",
      price: 120000000,
      priceType: "total",
      area: 6000,
      areaUnit: "sq.ft",
      status: "for-sale",
      location: {
        city: "Hyderabad",
        area: "Banjara Hills",
        address: "Road No. 12, Near GVK Mall"
      },
      features: ["Servant Quarters", "Home Office", "Outdoor Kitchen", "Garden", "Security", "Parking"],
      bedrooms: 5,
      bathrooms: 5,
      parking: 4,
      image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=600&h=400&fit=crop&crop=center",
      isFeatured: false,
      views: 234,
      contact: {
        phone: "+91 98765 43212",
        email: "banjara@villas.com"
      }
    },
    {
      id: 4,
      title: "3BHK Villa for Rent in Madhapur",
      description: "Fully furnished villa with modern amenities, perfect for corporate executives. Includes all utilities and maintenance services.",
      price: 85000,
      priceType: "per month",
      area: 2800,
      areaUnit: "sq.ft",
      status: "for-rent",
      location: {
        city: "Hyderabad",
        area: "Madhapur",
        address: "Near Cyber Towers"
      },
      features: ["Fully Furnished", "Utilities Included", "Maintenance", "Security", "Parking", "Garden"],
      bedrooms: 3,
      bathrooms: 3,
      parking: 2,
      image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=600&h=400&fit=crop&crop=center",
      isFeatured: true,
      views: 178,
      contact: {
        phone: "+91 98765 43213",
        email: "madhapur@villas.com"
      }
    },
    {
      id: 5,
      title: "Luxury 6BHK Villa in Hitech City",
      description: "Ultra-luxury villa with multiple floors, elevator, home automation, and panoramic city views. The epitome of luxury living.",
      price: 150000000,
      priceType: "total",
      area: 8000,
      areaUnit: "sq.ft",
      status: "for-sale",
      location: {
        city: "Hyderabad",
        area: "Hitech City",
        address: "Near Wipro Circle"
      },
      features: ["Multiple Floors", "Elevator", "Home Automation", "Panoramic Views", "Wine Cellar", "Security"],
      bedrooms: 6,
      bathrooms: 6,
      parking: 5,
      image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=600&h=400&fit=crop&crop=center",
      isFeatured: true,
      views: 567,
      contact: {
        phone: "+91 98765 43214",
        email: "hitech@villas.com"
      }
    },
    {
      id: 6,
      title: "2BHK Villa for Rent in Kondapur",
      description: "Cozy villa with garden and modern amenities, perfect for small families. Peaceful location with easy access to tech parks.",
      price: 45000,
      priceType: "per month",
      area: 1800,
      areaUnit: "sq.ft",
      status: "for-rent",
      location: {
        city: "Hyderabad",
        area: "Kondapur",
        address: "Near Mindspace"
      },
      features: ["Garden", "Modern Amenities", "Peaceful Location", "Security", "Parking"],
      bedrooms: 2,
      bathrooms: 2,
      parking: 1,
      image: "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=600&h=400&fit=crop&crop=center",
      isFeatured: false,
      views: 145,
      contact: {
        phone: "+91 98765 43215",
        email: "kondapur@villas.com"
      }
    }
  ], []);

  useEffect(() => {
    // Simulate loading
    setTimeout(() => {
      setProperties(villaProperties);
      setFilteredProperties(villaProperties);
      setLoading(false);
    }, 1000);
  }, [villaProperties]);

  // Filter properties based on search and filters
  useEffect(() => {
    let filtered = [...properties];

    // Search filter
    if (searchTerm) {
      filtered = filtered.filter(property =>
        property.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        property.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        property.location.area.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Status filter
    if (selectedStatus !== "all") {
      filtered = filtered.filter(property => property.status === selectedStatus);
    }

    // Price range filter
    if (priceRange !== "all") {
      filtered = filtered.filter(property => {
        const price = property.price;
        switch (priceRange) {
          case "under-50L":
            return price < 50000000;
          case "50L-1Cr":
            return price >= 50000000 && price < 100000000;
          case "1Cr-2Cr":
            return price >= 100000000 && price < 200000000;
          case "above-2Cr":
            return price >= 200000000;
          default:
            return true;
        }
      });
    }

    // Area range filter
    if (areaRange !== "all") {
      filtered = filtered.filter(property => {
        const area = property.area;
        switch (areaRange) {
          case "under-2000":
            return area < 2000;
          case "2000-4000":
            return area >= 2000 && area < 4000;
          case "4000-6000":
            return area >= 4000 && area < 6000;
          case "above-6000":
            return area >= 6000;
          default:
            return true;
        }
      });
    }

    // Bedrooms filter
    if (bedrooms !== "all") {
      filtered = filtered.filter(property => property.bedrooms === parseInt(bedrooms));
    }

    setFilteredProperties(filtered);
  }, [properties, searchTerm, selectedStatus, priceRange, areaRange, bedrooms]);

  const handleFavoriteToggle = (propertyId) => {
    setFavorites(prev =>
      prev.includes(propertyId)
        ? prev.filter(id => id !== propertyId)
        : [...prev, propertyId]
    );
  };

  const handleContact = (property) => {
    alert(`Contact Information:\nPhone: ${property.contact.phone}\nEmail: ${property.contact.email}`);
  };

  const formatPrice = (price, priceType) => {
    if (priceType === "per month") {
      return `₹${price.toLocaleString()}/month`;
    } else {
      if (price >= 10000000) {
        return `₹${(price / 10000000).toFixed(1)} Cr`;
      } else if (price >= 100000) {
        return `₹${(price / 100000).toFixed(1)} L`;
      } else {
        return `₹${price.toLocaleString()}`;
      }
    }
  };

  if (loading) {
    return (
      <div className="villas-loading">
        <div className="loading-spinner"></div>
        <p>Loading independent villas...</p>
      </div>
    );
  }

  return (
    <div className="independent-villas-page">
      {/* Hero Section */}
      <div className="villas-hero">
        <div className="hero-content">
          <h1>Independent Villas</h1>
          <p>Discover luxury independent villas with privacy, comfort, and modern amenities</p>
        </div>
      </div>

      {/* Search and Filter Section */}
      <div className="search-filter-section">
        <div className="search-container">
          <div className="search-input-wrapper">
            <FaSearch className="search-icon" />
            <input
              type="text"
              placeholder="Search independent villas..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="search-input"
            />
          </div>
        </div>

        <div className="filter-container">
          <button
            className={`filter-toggle ${showFilters ? 'active' : ''}`}
            onClick={() => setShowFilters(!showFilters)}
          >
            <FaFilter />
            Filters
          </button>

          <div className="view-mode-toggle">
            <button
              className={`view-btn ${viewMode === 'grid' ? 'active' : ''}`}
              onClick={() => setViewMode('grid')}
            >
              Grid
            </button>
            <button
              className={`view-btn ${viewMode === 'list' ? 'active' : ''}`}
              onClick={() => setViewMode('list')}
            >
              List
            </button>
          </div>
        </div>

        {/* Filter Panel */}
        {showFilters && (
          <div className="filter-panel">
            <div className="filter-group">
              <label>Status</label>
              <select
                value={selectedStatus}
                onChange={(e) => setSelectedStatus(e.target.value)}
              >
                <option value="all">All Status</option>
                <option value="for-sale">For Sale</option>
                <option value="for-rent">For Rent</option>
              </select>
            </div>

            <div className="filter-group">
              <label>Price Range</label>
              <select
                value={priceRange}
                onChange={(e) => setPriceRange(e.target.value)}
              >
                <option value="all">All Prices</option>
                <option value="under-50L">Under ₹50L</option>
                <option value="50L-1Cr">₹50L - ₹1Cr</option>
                <option value="1Cr-2Cr">₹1Cr - ₹2Cr</option>
                <option value="above-2Cr">Above ₹2Cr</option>
              </select>
            </div>

            <div className="filter-group">
              <label>Area Range</label>
              <select
                value={areaRange}
                onChange={(e) => setAreaRange(e.target.value)}
              >
                <option value="all">All Areas</option>
                <option value="under-2000">Under 2000 sq.ft</option>
                <option value="2000-4000">2000 - 4000 sq.ft</option>
                <option value="4000-6000">4000 - 6000 sq.ft</option>
                <option value="above-6000">Above 6000 sq.ft</option>
              </select>
            </div>

            <div className="filter-group">
              <label>Bedrooms</label>
              <select
                value={bedrooms}
                onChange={(e) => setBedrooms(e.target.value)}
              >
                <option value="all">All Bedrooms</option>
                <option value="2">2 BHK</option>
                <option value="3">3 BHK</option>
                <option value="4">4 BHK</option>
                <option value="5">5 BHK</option>
                <option value="6">6+ BHK</option>
              </select>
            </div>
          </div>
        )}
      </div>

      {/* Results Header */}
      <div className="results-header">
        <div className="results-info">
          <h2>Independent Villas</h2>
          <p>{filteredProperties.length} villas found</p>
        </div>
      </div>

      {/* Properties Grid/List */}
      {filteredProperties.length > 0 ? (
        <div className={`properties-container ${viewMode}`}>
          {filteredProperties.map(property => (
            <div key={property.id} className="property-card">
              <div className="property-image">
                <img src={property.image} alt={property.title} />
                {property.isFeatured && (
                  <div className="featured-badge">Featured</div>
                )}
                <button
                  className={`favorite-btn ${favorites.includes(property.id) ? 'active' : ''}`}
                  onClick={() => handleFavoriteToggle(property.id)}
                >
                  <FaHeart />
                </button>
              </div>

              <div className="property-content">
                <div className="property-header">
                  <h3>{property.title}</h3>
                  <div className="property-price">
                    {formatPrice(property.price, property.priceType)}
                  </div>
                </div>

                <div className="property-location">
                  <FaMapMarkerAlt />
                  <span>{property.location.area}, {property.location.city}</span>
                </div>

                <p className="property-description">{property.description}</p>

                <div className="property-details">
                  <div className="detail-item">
                    <FaBed />
                    <span>{property.bedrooms} BHK</span>
                  </div>
                  <div className="detail-item">
                    <FaBath />
                    <span>{property.bathrooms} Bath</span>
                  </div>
                  <div className="detail-item">
                    <FaCar />
                    <span>{property.parking} Parking</span>
                  </div>
                  <div className="detail-item">
                    <FaRulerCombined />
                    <span>{property.area.toLocaleString()} {property.areaUnit}</span>
                  </div>
                </div>

                <div className="property-features">
                  {property.features.slice(0, 3).map((feature, index) => (
                    <span key={index} className="feature-tag">{feature}</span>
                  ))}
                  {property.features.length > 3 && (
                    <span className="feature-tag">+{property.features.length - 3} more</span>
                  )}
                </div>

                <div className="property-actions">
                  <button
                    className="contact-btn"
                    onClick={() => handleContact(property)}
                  >
                    <FaPhone />
                    Contact
                  </button>
                  <button className="view-details-btn">
                    <FaEye />
                    View Details
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="no-results">
          <div className="no-results-content">
            <h3>No Independent Villas Found</h3>
            <p>Try adjusting your search criteria or filters</p>
            <button
              className="reset-filters-btn"
              onClick={() => {
                setSearchTerm("");
                setSelectedStatus("all");
                setPriceRange("all");
                setAreaRange("all");
                setBedrooms("all");
              }}
            >
              Reset Filters
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default IndependentVillas;
