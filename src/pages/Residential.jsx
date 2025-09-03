import React, { useState, useEffect, useMemo } from "react";
import { FaSearch, FaFilter, FaMapMarkerAlt, FaHome, FaRulerCombined, FaPhone, FaHeart, FaEye, FaBed, FaBath, FaCar, FaBuilding } from "react-icons/fa";
import "./Residential.css";

const Residential = () => {
  console.log("Residential component is loading..."); // Debug log
  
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

  // Sample residential properties data
  const residentialProperties = useMemo(() => [
    {
      id: 1,
      title: "Modern 3BHK Apartment in Hitech City",
      description: "Spacious apartment with modern amenities, balcony with city views, and excellent connectivity to tech parks and shopping centers.",
      price: 8500000,
      priceType: "total",
      area: 1450,
      areaUnit: "sq.ft",
      status: "for-sale",
      type: "apartment",
      location: {
        city: "Hyderabad",
        area: "Hitech City",
        address: "Near Wipro Circle"
      },
      features: ["Balcony", "Parking", "Security", "Lift", "Power Backup", "Gym"],
      bedrooms: 3,
      bathrooms: 2,
      parking: 1,
      floor: 8,
      totalFloors: 15,
      image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=400",
      isFeatured: true,
      views: 234,
      contact: {
        phone: "+91 98765 43210",
        email: "hitech@residential.com"
      }
    },
    {
      id: 2,
      title: "Luxury 2BHK Flat in Jubilee Hills",
      description: "Premium apartment with high-end finishes, private terrace, and exclusive amenities. Perfect for young professionals.",
      price: 6500000,
      priceType: "total",
      area: 1200,
      areaUnit: "sq.ft",
      status: "for-sale",
      type: "apartment",
      location: {
        city: "Hyderabad",
        area: "Jubilee Hills",
        address: "Road No. 36"
      },
      features: ["Private Terrace", "Modular Kitchen", "Security", "Lift", "Garden", "Parking"],
      bedrooms: 2,
      bathrooms: 2,
      parking: 1,
      floor: 12,
      totalFloors: 18,
      image: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=400",
      isFeatured: true,
      views: 189,
      contact: {
        phone: "+91 98765 43211",
        email: "jubilee@residential.com"
      }
    },
    {
      id: 3,
      title: "Cozy 1BHK for Rent in Gachibowli",
      description: "Fully furnished apartment with all modern amenities, perfect for students and young professionals. Includes utilities.",
      price: 25000,
      priceType: "per month",
      area: 650,
      areaUnit: "sq.ft",
      status: "for-rent",
      type: "apartment",
      location: {
        city: "Hyderabad",
        area: "Gachibowli",
        address: "Near DLF Cybercity"
      },
      features: ["Fully Furnished", "Utilities Included", "Security", "Lift", "Parking"],
      bedrooms: 1,
      bathrooms: 1,
      parking: 1,
      floor: 5,
      totalFloors: 12,
      image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=400",
      isFeatured: false,
      views: 145,
      contact: {
        phone: "+91 98765 43212",
        email: "gachibowli@residential.com"
      }
    },
    {
      id: 4,
      title: "Spacious 4BHK Villa in Banjara Hills",
      description: "Independent villa with garden, servant quarters, and modern amenities. Perfect for large families seeking privacy.",
      price: 45000000,
      priceType: "total",
      area: 3200,
      areaUnit: "sq.ft",
      status: "for-sale",
      type: "villa",
      location: {
        city: "Hyderabad",
        area: "Banjara Hills",
        address: "Road No. 12"
      },
      features: ["Garden", "Servant Quarters", "Security", "Parking", "Modular Kitchen"],
      bedrooms: 4,
      bathrooms: 4,
      parking: 3,
      floor: 2,
      totalFloors: 2,
      image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=400",
      isFeatured: true,
      views: 312,
      contact: {
        phone: "+91 98765 43213",
        email: "banjara@residential.com"
      }
    },
    {
      id: 5,
      title: "Premium 3BHK Penthouse in Madhapur",
      description: "Luxury penthouse with panoramic city views, private terrace, and exclusive amenities. The epitome of luxury living.",
      price: 28000000,
      priceType: "total",
      area: 2200,
      areaUnit: "sq.ft",
      status: "for-sale",
      type: "penthouse",
      location: {
        city: "Hyderabad",
        area: "Madhapur",
        address: "Near Cyber Towers"
      },
      features: ["Panoramic Views", "Private Terrace", "Luxury Amenities", "Security", "Parking"],
      bedrooms: 3,
      bathrooms: 3,
      parking: 2,
      floor: 25,
      totalFloors: 25,
      image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=400",
      isFeatured: true,
      views: 456,
      contact: {
        phone: "+91 98765 43214",
        email: "madhapur@residential.com"
      }
    },
    {
      id: 6,
      title: "2BHK Apartment for Rent in Kondapur",
      description: "Well-maintained apartment with good connectivity to tech parks and shopping areas. Ideal for working professionals.",
      price: 35000,
      priceType: "per month",
      area: 1100,
      areaUnit: "sq.ft",
      status: "for-rent",
      type: "apartment",
      location: {
        city: "Hyderabad",
        area: "Kondapur",
        address: "Near Mindspace"
      },
      features: ["Well Maintained", "Good Connectivity", "Security", "Lift", "Parking"],
      bedrooms: 2,
      bathrooms: 2,
      parking: 1,
      floor: 6,
      totalFloors: 14,
      image: "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=400",
      isFeatured: false,
      views: 98,
      contact: {
        phone: "+91 98765 43215",
        email: "kondapur@residential.com"
      }
    },
    {
      id: 7,
      title: "Luxury 5BHK Villa in Hitech City",
      description: "Ultra-luxury villa with smart home features, swimming pool, and extensive outdoor space. Perfect for luxury living.",
      price: 85000000,
      priceType: "total",
      area: 4500,
      areaUnit: "sq.ft",
      status: "for-sale",
      type: "villa",
      location: {
        city: "Hyderabad",
        area: "Hitech City",
        address: "Near Wipro Circle"
      },
      features: ["Swimming Pool", "Smart Home", "Garden", "Security", "Parking", "Home Theater"],
      bedrooms: 5,
      bathrooms: 5,
      parking: 4,
      floor: 2,
      totalFloors: 2,
      image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=400",
      isFeatured: true,
      views: 567,
      contact: {
        phone: "+91 98765 43216",
        email: "hitech@residential.com"
      }
    },
    {
      id: 8,
      title: "Studio Apartment for Rent in Secunderabad",
      description: "Compact studio apartment perfect for students and young professionals. Includes basic amenities and good connectivity.",
      price: 15000,
      priceType: "per month",
      area: 400,
      areaUnit: "sq.ft",
      status: "for-rent",
      type: "studio",
      location: {
        city: "Hyderabad",
        area: "Secunderabad",
        address: "Near Paradise Circle"
      },
      features: ["Compact Design", "Basic Amenities", "Security", "Lift", "Parking"],
      bedrooms: 1,
      bathrooms: 1,
      parking: 1,
      floor: 3,
      totalFloors: 8,
      image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=400",
      isFeatured: false,
      views: 76,
      contact: {
        phone: "+91 98765 43217",
        email: "secunderabad@residential.com"
      }
    }
  ], []);

  useEffect(() => {
    console.log("Residential component mounted, loading properties..."); // Debug log
    // Simulate loading
    setTimeout(() => {
      setProperties(residentialProperties);
      setFilteredProperties(residentialProperties);
      setLoading(false);
      console.log("Properties loaded successfully"); // Debug log
    }, 1000);
  }, [residentialProperties]);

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
          case "1000-1500":
            return area >= 1000 && area < 1500;
          case "1500-2000":
            return area >= 1500 && area < 2000;
          case "above-2000":
            return area >= 2000;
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
      case 'penthouse':
        return <FaBuilding />;
      case 'studio':
        return <FaHome />;
      default:
        return <FaHome />;
    }
  };

  if (loading) {
    return (
      <div className="residential-loading">
        <div className="loading-spinner"></div>
        <p>Loading residential properties...</p>
      </div>
    );
  }

  return (
    <div className="residential-page" style={{ minHeight: '100vh', background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}>
      {/* Hero Section */}
      <div className="residential-hero">
        <div className="hero-content">
          <h1>Residential Properties</h1>
          <p>Find your perfect home - from cozy apartments to luxury villas</p>
        </div>
      </div>

      {/* Search and Filter Section */}
      <div className="search-filter-section">
        <div className="search-container">
          <div className="search-input-wrapper">
            <FaSearch className="search-icon" />
            <input
              type="text"
              placeholder="Search residential properties..."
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
                <option value="penthouse">Penthouse</option>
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
                <option value="1000-1500">1000 - 1500 sq.ft</option>
                <option value="1500-2000">1500 - 2000 sq.ft</option>
                <option value="above-2000">Above 2000 sq.ft</option>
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
          <h2>Residential Properties</h2>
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
                  {property.type === 'apartment' || property.type === 'penthouse' || property.type === 'studio' ? (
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
            <h3>No Residential Properties Found</h3>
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

export default Residential;
