import React, { useState, useEffect, useMemo } from "react";
import { FaSearch, FaFilter, FaMapMarkerAlt, FaHome, FaRulerCombined, FaPhone, FaHeart, FaEye, FaBed, FaBath, FaCar, FaBuilding, FaShieldAlt, FaSwimmingPool, FaTree, FaDumbbell } from "react-icons/fa";
import "./Gatedcommunity.css";

const GatedCommunity = () => {
  const [properties, setProperties] = useState([]);
  const [filteredProperties, setFilteredProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedType, setSelectedType] = useState("all");
  const [selectedStatus, setSelectedStatus] = useState("all");
  const [priceRange, setPriceRange] = useState("all");
  const [areaRange, setAreaRange] = useState("all");
  const [bedrooms, setBedrooms] = useState("all");
  const [viewMode, setViewMode] = useState("grid");
  const [favorites, setFavorites] = useState([]);
  const [showFilters, setShowFilters] = useState(false);

  // Sample gated community properties data
  const gatedCommunityProperties = useMemo(() => [
    {
      id: 1,
      title: "Luxury 3BHK Villa in Prestige City",
      description: "Exclusive villa in a premium gated community with world-class amenities, 24/7 security, and lush green surroundings. Perfect for luxury living.",
      price: 12000000,
      priceType: "total",
      area: 2200,
      areaUnit: "sq.ft",
      status: "for-sale",
      type: "villa",
      location: {
        city: "Hyderabad",
        area: "Gachibowli",
        address: "Prestige City, Near DLF Cybercity"
      },
      features: ["24/7 Security", "Swimming Pool", "Gym", "Garden", "Clubhouse", "Parking"],
      amenities: ["Security", "Swimming Pool", "Gym", "Garden", "Clubhouse", "Children's Play Area", "Walking Track", "Tennis Court"],
      bedrooms: 3,
      bathrooms: 3,
      parking: 2,
      floor: 1,
      totalFloors: 2,
      image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=400",
      isFeatured: true,
      views: 345,
      contact: {
        phone: "+91 98765 43210",
        email: "prestige@gatedcommunity.com"
      }
    },
    {
      id: 2,
      title: "Premium 4BHK Apartment in Lodha Park",
      description: "Spacious apartment in a high-end gated community with modern amenities, landscaped gardens, and excellent connectivity to tech parks.",
      price: 9500000,
      priceType: "total",
      area: 1850,
      areaUnit: "sq.ft",
      status: "for-sale",
      type: "apartment",
      location: {
        city: "Hyderabad",
        area: "Hitech City",
        address: "Lodha Park, Near Wipro Circle"
      },
      features: ["Premium Location", "Modern Amenities", "Security", "Lift", "Power Backup", "Gym"],
      amenities: ["Security", "Swimming Pool", "Gym", "Garden", "Clubhouse", "Spa", "Restaurant", "Concierge"],
      bedrooms: 4,
      bathrooms: 3,
      parking: 2,
      floor: 12,
      totalFloors: 25,
      image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=400",
      isFeatured: true,
      views: 289,
      contact: {
        phone: "+91 98765 43211",
        email: "lodha@gatedcommunity.com"
      }
    },
    {
      id: 3,
      title: "2BHK Apartment for Rent in Brigade Gateway",
      description: "Fully furnished apartment in a secure gated community with all modern amenities. Perfect for families seeking safety and comfort.",
      price: 45000,
      priceType: "per month",
      area: 1200,
      areaUnit: "sq.ft",
      status: "for-rent",
      type: "apartment",
      location: {
        city: "Hyderabad",
        area: "Jubilee Hills",
        address: "Brigade Gateway, Road No. 36"
      },
      features: ["Fully Furnished", "Security", "Amenities", "Garden", "Parking", "Maintenance"],
      amenities: ["Security", "Swimming Pool", "Gym", "Garden", "Clubhouse", "Children's Play Area", "Walking Track"],
      bedrooms: 2,
      bathrooms: 2,
      parking: 1,
      floor: 8,
      totalFloors: 18,
      image: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=400",
      isFeatured: false,
      views: 156,
      contact: {
        phone: "+91 98765 43212",
        email: "brigade@gatedcommunity.com"
      }
    },
    {
      id: 4,
      title: "Luxury 5BHK Villa in Godrej Woods",
      description: "Ultra-luxury villa in an exclusive gated community with private garden, swimming pool, and premium amenities. The epitome of luxury living.",
      price: 25000000,
      priceType: "total",
      area: 4500,
      areaUnit: "sq.ft",
      status: "for-sale",
      type: "villa",
      location: {
        city: "Hyderabad",
        area: "Banjara Hills",
        address: "Godrej Woods, Road No. 12"
      },
      features: ["Private Garden", "Swimming Pool", "Luxury Amenities", "Security", "Parking", "Home Theater"],
      amenities: ["Security", "Swimming Pool", "Gym", "Garden", "Clubhouse", "Spa", "Restaurant", "Concierge", "Tennis Court", "Basketball Court"],
      bedrooms: 5,
      bathrooms: 5,
      parking: 4,
      floor: 2,
      totalFloors: 2,
      image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=400",
      isFeatured: true,
      views: 567,
      contact: {
        phone: "+91 98765 43213",
        email: "godrej@gatedcommunity.com"
      }
    },
    {
      id: 5,
      title: "3BHK Apartment in Sobha Dream Gardens",
      description: "Beautiful apartment in a well-maintained gated community with excellent amenities and peaceful surroundings. Ideal for families.",
      price: 7500000,
      priceType: "total",
      area: 1650,
      areaUnit: "sq.ft",
      status: "for-sale",
      type: "apartment",
      location: {
        city: "Hyderabad",
        area: "Madhapur",
        address: "Sobha Dream Gardens, Near Cyber Towers"
      },
      features: ["Well Maintained", "Peaceful Location", "Security", "Amenities", "Garden", "Parking"],
      amenities: ["Security", "Swimming Pool", "Gym", "Garden", "Clubhouse", "Children's Play Area", "Walking Track", "Badminton Court"],
      bedrooms: 3,
      bathrooms: 3,
      parking: 2,
      floor: 6,
      totalFloors: 15,
      image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=400",
      isFeatured: false,
      views: 234,
      contact: {
        phone: "+91 98765 43214",
        email: "sobha@gatedcommunity.com"
      }
    },
    {
      id: 6,
      title: "1BHK Studio for Rent in DLF Cybercity",
      description: "Compact studio apartment in a premium gated community perfect for young professionals. Includes all basic amenities and security.",
      price: 28000,
      priceType: "per month",
      area: 650,
      areaUnit: "sq.ft",
      status: "for-rent",
      type: "studio",
      location: {
        city: "Hyderabad",
        area: "Gachibowli",
        address: "DLF Cybercity, Near Mindspace"
      },
      features: ["Compact Design", "Security", "Basic Amenities", "Garden", "Parking"],
      amenities: ["Security", "Swimming Pool", "Gym", "Garden", "Clubhouse", "Children's Play Area"],
      bedrooms: 1,
      bathrooms: 1,
      parking: 1,
      floor: 4,
      totalFloors: 12,
      image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=400",
      isFeatured: false,
      views: 98,
      contact: {
        phone: "+91 98765 43215",
        email: "dlf@gatedcommunity.com"
      }
    },
    {
      id: 7,
      title: "Luxury 6BHK Villa in Prestige Lakeside",
      description: "Ultra-luxury villa with lake views in an exclusive gated community. Features private swimming pool, home automation, and premium amenities.",
      price: 35000000,
      priceType: "total",
      area: 6000,
      areaUnit: "sq.ft",
      status: "for-sale",
      type: "villa",
      location: {
        city: "Hyderabad",
        area: "Hitech City",
        address: "Prestige Lakeside, Near Wipro Circle"
      },
      features: ["Lake Views", "Private Pool", "Home Automation", "Luxury Amenities", "Security", "Parking"],
      amenities: ["Security", "Swimming Pool", "Gym", "Garden", "Clubhouse", "Spa", "Restaurant", "Concierge", "Tennis Court", "Basketball Court", "Squash Court"],
      bedrooms: 6,
      bathrooms: 6,
      parking: 5,
      floor: 2,
      totalFloors: 2,
      image: "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=400",
      isFeatured: true,
      views: 678,
      contact: {
        phone: "+91 98765 43216",
        email: "prestige@gatedcommunity.com"
      }
    },
    {
      id: 8,
      title: "2BHK Apartment in Mantri Pinnacle",
      description: "Modern apartment in a well-planned gated community with excellent amenities and connectivity. Perfect for working professionals.",
      price: 6500000,
      priceType: "total",
      area: 1350,
      areaUnit: "sq.ft",
      status: "for-sale",
      type: "apartment",
      location: {
        city: "Hyderabad",
        area: "Kondapur",
        address: "Mantri Pinnacle, Near Mindspace"
      },
      features: ["Modern Design", "Good Connectivity", "Security", "Amenities", "Garden", "Parking"],
      amenities: ["Security", "Swimming Pool", "Gym", "Garden", "Clubhouse", "Children's Play Area", "Walking Track", "Badminton Court"],
      bedrooms: 2,
      bathrooms: 2,
      parking: 1,
      floor: 10,
      totalFloors: 20,
      image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=400",
      isFeatured: false,
      views: 145,
      contact: {
        phone: "+91 98765 43217",
        email: "mantri@gatedcommunity.com"
      }
    }
  ], []);

  useEffect(() => {
    // Simulate loading
    setTimeout(() => {
      setProperties(gatedCommunityProperties);
      setFilteredProperties(gatedCommunityProperties);
      setLoading(false);
    }, 1000);
  }, [gatedCommunityProperties]);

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
          case "under-50L":
            return price < 5000000;
          case "50L-1Cr":
            return price >= 5000000 && price < 10000000;
          case "1Cr-2Cr":
            return price >= 10000000 && price < 20000000;
          case "above-2Cr":
            return price >= 20000000;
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
          case "2000-3000":
            return area >= 2000 && area < 3000;
          case "above-3000":
            return area >= 3000;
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
  }, [properties, searchTerm, selectedType, selectedStatus, priceRange, areaRange, bedrooms]);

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

  const getPropertyTypeIcon = (type) => {
    switch (type) {
      case 'apartment':
        return <FaBuilding />;
      case 'villa':
        return <FaHome />;
      case 'studio':
        return <FaHome />;
      default:
        return <FaHome />;
    }
  };

  if (loading) {
    return (
      <div className="gated-loading">
        <div className="loading-spinner"></div>
        <p>Loading gated community properties...</p>
      </div>
    );
  }

  return (
    <div className="gated-community-page">
      {/* Hero Section */}
      <div className="gated-hero">
        <div className="hero-content">
          <h1>Gated Communities</h1>
          <p>Discover exclusive gated community living with premium amenities and security</p>
        </div>
      </div>

      {/* Search and Filter Section */}
      <div className="search-filter-section">
        <div className="search-container">
          <div className="search-input-wrapper">
            <FaSearch className="search-icon" />
            <input
              type="text"
              placeholder="Search gated community properties..."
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
                <option value="apartment">Apartment</option>
                <option value="villa">Villa</option>
                <option value="studio">Studio</option>
              </select>
            </div>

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
                <option value="under-1000">Under 1000 sq.ft</option>
                <option value="1000-2000">1000 - 2000 sq.ft</option>
                <option value="2000-3000">2000 - 3000 sq.ft</option>
                <option value="above-3000">Above 3000 sq.ft</option>
              </select>
            </div>

            <div className="filter-group">
              <label>Bedrooms</label>
              <select
                value={bedrooms}
                onChange={(e) => setBedrooms(e.target.value)}
              >
                <option value="all">All Bedrooms</option>
                <option value="1">1 BHK</option>
                <option value="2">2 BHK</option>
                <option value="3">3 BHK</option>
                <option value="4">4 BHK</option>
                <option value="5">5+ BHK</option>
              </select>
            </div>
          </div>
        )}
      </div>

      {/* Results Header */}
      <div className="results-header">
        <div className="results-info">
          <h2>Gated Community Properties</h2>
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
                <div className="property-type-badge">
                  {getPropertyTypeIcon(property.type)}
                  <span>{property.type.charAt(0).toUpperCase() + property.type.slice(1)}</span>
                </div>
                <div className="security-badge">
                  <FaShieldAlt />
                  <span>Gated Community</span>
                </div>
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
                  {property.type === 'apartment' || property.type === 'studio' ? (
                    <div className="detail-item">
                      <FaBuilding />
                      <span>Floor {property.floor}/{property.totalFloors}</span>
                    </div>
                  ) : null}
                </div>

                <div className="property-features">
                  {property.features.slice(0, 3).map((feature, index) => (
                    <span key={index} className="feature-tag">{feature}</span>
                  ))}
                  {property.features.length > 3 && (
                    <span className="feature-tag">+{property.features.length - 3} more</span>
                  )}
                </div>

                <div className="community-amenities">
                  <h4>Community Amenities</h4>
                  <div className="amenities-grid">
                    {property.amenities.slice(0, 6).map((amenity, index) => (
                      <span key={index} className="amenity-tag">
                        {amenity === 'Security' && <FaShieldAlt />}
                        {amenity === 'Swimming Pool' && <FaSwimmingPool />}
                        {amenity === 'Gym' && <FaDumbbell />}
                        {amenity === 'Garden' && <FaTree />}
                        {amenity}
                      </span>
                    ))}
                    {property.amenities.length > 6 && (
                      <span className="amenity-tag">+{property.amenities.length - 6} more</span>
                    )}
                  </div>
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
            <h3>No Gated Community Properties Found</h3>
            <p>Try adjusting your search criteria or filters</p>
            <button
              className="reset-filters-btn"
              onClick={() => {
                setSearchTerm("");
                setSelectedType("all");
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

export default GatedCommunity;
