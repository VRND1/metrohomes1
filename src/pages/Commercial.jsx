import React, { useState, useEffect, useMemo } from "react";
import { FaSearch, FaFilter, FaMapMarkerAlt, FaBuilding, FaRulerCombined, FaPhone, FaHeart, FaEye } from "react-icons/fa";
import "./Commercial.css";

const Commercial = () => {
  const [properties, setProperties] = useState([]);
  const [filteredProperties, setFilteredProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedType, setSelectedType] = useState("all");
  const [selectedStatus, setSelectedStatus] = useState("all");
  const [priceRange, setPriceRange] = useState("all");
  const [areaRange, setAreaRange] = useState("all");
  const [viewMode, setViewMode] = useState("grid");
  const [favorites, setFavorites] = useState([]);
  const [showFilters, setShowFilters] = useState(false);

  // Sample commercial properties data
  const commercialProperties = useMemo(() => [
    {
      id: 1,
      title: "Premium Office Space in Hitech City",
      description: "Modern office space with state-of-the-art facilities, perfect for tech companies and startups. Features include high-speed internet, conference rooms, and 24/7 security.",
      price: 85000,
      priceType: "per month",
      area: 2500,
      areaUnit: "sq.ft",
      type: "office",
      status: "for-rent",
      location: {
        city: "Hyderabad",
        area: "Hitech City",
        address: "DLF Cybercity, Phase 2"
      },
      features: ["High-Speed Internet", "Conference Rooms", "24/7 Security", "Parking", "Cafeteria", "Gym"],
      image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=400",
      isFeatured: true,
      views: 245,
      contact: {
        phone: "+91 98765 43210",
        email: "hitech@commercial.com"
      }
    },
    {
      id: 2,
      title: "Retail Shop in Banjara Hills",
      description: "Prime retail location with high footfall, ideal for fashion boutiques, restaurants, or retail stores. Excellent visibility and parking facilities.",
      price: 45000,
      priceType: "per month",
      area: 1200,
      areaUnit: "sq.ft",
      type: "retail",
      status: "for-rent",
      location: {
        city: "Hyderabad",
        area: "Banjara Hills",
        address: "Road No. 12, Near GVK Mall"
      },
      features: ["High Footfall", "Parking", "Security", "Storage Space", "Display Windows"],
      image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=400",
      isFeatured: true,
      views: 189,
      contact: {
        phone: "+91 98765 43211",
        email: "banjara@commercial.com"
      }
    },
    {
      id: 3,
      title: "Warehouse in Jeedimetla",
      description: "Large warehouse space with loading docks, perfect for logistics and storage businesses. Includes office space and security systems.",
      price: 35000,
      priceType: "per month",
      area: 5000,
      areaUnit: "sq.ft",
      type: "warehouse",
      status: "for-rent",
      location: {
        city: "Hyderabad",
        area: "Jeedimetla",
        address: "Industrial Area, Near NH44"
      },
      features: ["Loading Docks", "Office Space", "Security", "24/7 Access", "Parking"],
      image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=400",
      isFeatured: false,
      views: 156,
      contact: {
        phone: "+91 98765 43212",
        email: "jeedimetla@commercial.com"
      }
    },
    {
      id: 4,
      title: "Commercial Building for Sale - Gachibowli",
      description: "Complete commercial building with multiple floors, suitable for corporate offices, training centers, or mixed-use development.",
      price: 85000000,
      priceType: "total",
      area: 8000,
      areaUnit: "sq.ft",
      type: "building",
      status: "for-sale",
      location: {
        city: "Hyderabad",
        area: "Gachibowli",
        address: "Near Wipro Circle"
      },
      features: ["Multiple Floors", "Lift", "Power Backup", "Parking", "Security"],
      image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=400",
      isFeatured: true,
      views: 312,
      contact: {
        phone: "+91 98765 43213",
        email: "gachibowli@commercial.com"
      }
    },
    {
      id: 5,
      title: "Co-working Space in Madhapur",
      description: "Flexible co-working space with modern amenities, meeting rooms, and networking opportunities. Perfect for freelancers and small teams.",
      price: 15000,
      priceType: "per month",
      area: 800,
      areaUnit: "sq.ft",
      type: "coworking",
      status: "for-rent",
      location: {
        city: "Hyderabad",
        area: "Madhapur",
        address: "Near Cyber Towers"
      },
      features: ["Flexible Seating", "Meeting Rooms", "High-Speed Internet", "Coffee Bar", "Networking Events"],
      image: "https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=400",
      isFeatured: false,
      views: 134,
      contact: {
        phone: "+91 98765 43214",
        email: "madhapur@commercial.com"
      }
    },
    {
      id: 6,
      title: "Restaurant Space in Jubilee Hills",
      description: "Ready-to-move restaurant space with kitchen setup, dining area, and outdoor seating. Perfect for fine dining or casual restaurants.",
      price: 65000,
      priceType: "per month",
      area: 1800,
      areaUnit: "sq.ft",
      type: "restaurant",
      status: "for-rent",
      location: {
        city: "Hyderabad",
        area: "Jubilee Hills",
        address: "Road No. 36, Near Film Nagar"
      },
      features: ["Kitchen Setup", "Dining Area", "Outdoor Seating", "Parking", "Storage"],
      image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=400",
      isFeatured: true,
      views: 201,
      contact: {
        phone: "+91 98765 43215",
        email: "jubilee@commercial.com"
      }
    }
  ], []);

  useEffect(() => {
    // Simulate loading
    setTimeout(() => {
      setProperties(commercialProperties);
      setFilteredProperties(commercialProperties);
      setLoading(false);
    }, 1000);
  }, [commercialProperties]);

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

    // Type filter
    if (selectedType !== "all") {
      filtered = filtered.filter(property => property.type === selectedType);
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
          case "under-50k":
            return price < 50000;
          case "50k-100k":
            return price >= 50000 && price < 100000;
          case "100k-200k":
            return price >= 100000 && price < 200000;
          case "above-200k":
            return price >= 200000;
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
          case "under-1000":
            return area < 1000;
          case "1000-2000":
            return area >= 1000 && area < 2000;
          case "2000-5000":
            return area >= 2000 && area < 5000;
          case "above-5000":
            return area >= 5000;
          default:
            return true;
        }
      });
    }

    setFilteredProperties(filtered);
  }, [properties, searchTerm, selectedType, selectedStatus, priceRange, areaRange]);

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
      <div className="commercial-loading">
        <div className="loading-spinner"></div>
        <p>Loading commercial properties...</p>
      </div>
    );
  }

  return (
    <div className="commercial-page">
      {/* Hero Section */}
      <div className="commercial-hero">
        <div className="hero-content">
          <h1>Commercial Properties</h1>
          <p>Discover premium office spaces, retail shops, warehouses, and more</p>
        </div>
      </div>

      {/* Search and Filter Section */}
      <div className="search-filter-section">
        <div className="search-container">
          <div className="search-input-wrapper">
            <FaSearch className="search-icon" />
            <input
              type="text"
              placeholder="Search commercial properties..."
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
              <label>Property Type</label>
              <select
                value={selectedType}
                onChange={(e) => setSelectedType(e.target.value)}
              >
                <option value="all">All Types</option>
                <option value="office">Office Space</option>
                <option value="retail">Retail Shop</option>
                <option value="warehouse">Warehouse</option>
                <option value="building">Commercial Building</option>
                <option value="coworking">Co-working Space</option>
                <option value="restaurant">Restaurant</option>
              </select>
            </div>

            <div className="filter-group">
              <label>Status</label>
              <select
                value={selectedStatus}
                onChange={(e) => setSelectedStatus(e.target.value)}
              >
                <option value="all">All Status</option>
                <option value="for-rent">For Rent</option>
                <option value="for-sale">For Sale</option>
              </select>
            </div>

            <div className="filter-group">
              <label>Price Range</label>
              <select
                value={priceRange}
                onChange={(e) => setPriceRange(e.target.value)}
              >
                <option value="all">All Prices</option>
                <option value="under-50k">Under ₹50K</option>
                <option value="50k-100k">₹50K - ₹1L</option>
                <option value="100k-200k">₹1L - ₹2L</option>
                <option value="above-200k">Above ₹2L</option>
              </select>
            </div>

            <div className="filter-group">
              <label>Area Range</label>
              <select
                value={areaRange}
                onChange={(e) => setAreaRange(e.target.value)}
              >
                <option value="all">All Areas</option>
                <option value="under-1000">Under 1000 sq.ft</option>
                <option value="1000-2000">1000 - 2000 sq.ft</option>
                <option value="2000-5000">2000 - 5000 sq.ft</option>
                <option value="above-5000">Above 5000 sq.ft</option>
              </select>
            </div>
          </div>
        )}
      </div>

      {/* Results Header */}
      <div className="results-header">
        <div className="results-info">
          <h2>Commercial Properties</h2>
          <p>{filteredProperties.length} properties found</p>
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
                    <FaBuilding />
                    <span>{property.type.charAt(0).toUpperCase() + property.type.slice(1)}</span>
                  </div>
                  <div className="detail-item">
                    <FaRulerCombined />
                    <span>{property.area.toLocaleString()} {property.areaUnit}</span>
                  </div>
                  <div className="detail-item">
                    <FaEye />
                    <span>{property.views} views</span>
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
            <h3>No Commercial Properties Found</h3>
            <p>Try adjusting your search criteria or filters</p>
            <button
              className="reset-filters-btn"
              onClick={() => {
                setSearchTerm("");
                setSelectedType("all");
                setSelectedStatus("all");
                setPriceRange("all");
                setAreaRange("all");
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

export default Commercial;
