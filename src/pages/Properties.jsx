import React, { useState } from "react";
import "./Properties.css";
import PropertySearch from "../components/PropertySearch";
import PropertyDisplay from "../components/PropertyDisplay";
import propertiesImg from "../assets/properties.jpg";

const PropertiesPage = () => {
  const [searchResults, setSearchResults] = useState([]);
  const [isSearching, setIsSearching] = useState(false);
  const [showPropertyDisplay, setShowPropertyDisplay] = useState(false);

  // Sample property data for search functionality
  const allProperties = [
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
    },
    {
      id: 7,
      title: "Luxury 3BHK in Kukatpally",
      description: "Modern apartment with world-class amenities and excellent connectivity.",
      price: 4500000,
      area: 1800,
      areaUnit: "sq.ft",
      bedrooms: 3,
      bathrooms: 3,
      facing: "North-East",
      location: {
        state: "Telangana",
        city: "Hyderabad",
        area: "Kukatpally"
      },
      image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=400",
      features: ["Swimming Pool", "Gym", "Garden", "Security", "24/7 Water"],
      propertyType: "Apartment",
      isVerified: true,
      isPremium: true,
      pricePerSqFt: 2500
    },
    {
      id: 8,
      title: "Commercial Office Space in Electronic City",
      description: "Premium office space with modern infrastructure and excellent connectivity.",
      price: 18000000,
      area: 1500,
      areaUnit: "sq.ft",
      bedrooms: 0,
      bathrooms: 3,
      facing: "East",
      location: {
        state: "Karnataka",
        city: "Bangalore",
        area: "Electronic City"
      },
      image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=400",
      features: ["Modern Infrastructure", "Parking", "Security", "24/7 Access"],
      propertyType: "Commercial",
      isVerified: true,
      isPremium: false,
      pricePerSqFt: 12000
    }
  ];

  const handleSearch = (filters) => {
    setIsSearching(true);
    
    // Simulate search delay
    setTimeout(() => {
      let filteredProperties = [...allProperties];

      // Filter by location
      if (filters.location) {
        const [state, city, area] = filters.location.split(' > ');
        filteredProperties = filteredProperties.filter(property => {
          if (area) {
            return property.location.area.toLowerCase() === area.toLowerCase();
          } else if (city) {
            return property.location.city.toLowerCase() === city.toLowerCase();
          } else if (state) {
            return property.location.state.toLowerCase() === state.toLowerCase();
          }
          return true;
        });
      }

      // Filter by property type
      if (filters.propertyType) {
        filteredProperties = filteredProperties.filter(property =>
          property.propertyType.toLowerCase().includes(filters.propertyType.toLowerCase())
        );
      }

      // Filter by price range
      if (filters.priceRange) {
        const priceRanges = {
          "Under ₹50 Lakhs": 5000000,
          "₹50 Lakhs - ₹1 Crore": 10000000,
          "₹1 Crore - ₹2 Crores": 20000000,
          "₹2 Crores - ₹5 Crores": 50000000,
          "₹5 Crores - ₹10 Crores": 100000000,
          "₹10 Crores+": Infinity
        };
        
        const maxPrice = priceRanges[filters.priceRange];
        if (maxPrice) {
          filteredProperties = filteredProperties.filter(property => property.price <= maxPrice);
        }
      }

      // Filter by keyword
      if (filters.keyword) {
        const keyword = filters.keyword.toLowerCase();
        filteredProperties = filteredProperties.filter(property =>
          property.title.toLowerCase().includes(keyword) ||
          property.description.toLowerCase().includes(keyword) ||
          property.features.some(feature => feature.toLowerCase().includes(keyword)) ||
          property.location.area.toLowerCase().includes(keyword) ||
          property.location.city.toLowerCase().includes(keyword)
        );
      }

      // Filter by area range
      if (filters.areaRange) {
        const areaRanges = {
          "0 – 100 sq.yards": [0, 100],
          "100 – 150 sq.yards": [100, 150],
          "150 – 250 sq.yards": [150, 250],
          "250 – 500 sq.yards": [250, 500],
          "500 – 1000 sq.yards": [500, 1000],
          "1000 – 2000 sq.yards": [1000, 2000],
          "2000 – 5000 sq.yards": [2000, 5000],
          "5000+ sq.yards": [5000, Infinity]
        };
        
        const [minArea, maxArea] = areaRanges[filters.areaRange] || [0, Infinity];
        filteredProperties = filteredProperties.filter(property => {
          const propertyArea = property.areaUnit === "sq.yards" ? property.area : property.area * 0.111111;
          return propertyArea >= minArea && propertyArea <= maxArea;
        });
      }

      // Filter by facing direction
      if (filters.facingDirection) {
        filteredProperties = filteredProperties.filter(property =>
          property.facing.toLowerCase() === filters.facingDirection.toLowerCase()
        );
      }

      // Sort results
      if (filters.sortBy) {
        switch (filters.sortBy) {
          case "Price: Low to High":
            filteredProperties.sort((a, b) => a.price - b.price);
            break;
          case "Price: High to Low":
            filteredProperties.sort((a, b) => b.price - a.price);
            break;
          case "Area: Low to High":
            filteredProperties.sort((a, b) => a.area - b.area);
            break;
          case "Area: High to Low":
            filteredProperties.sort((a, b) => b.area - a.area);
            break;
          case "Newest First":
            filteredProperties.sort((a, b) => b.id - a.id);
            break;
          case "Oldest First":
            filteredProperties.sort((a, b) => a.id - b.id);
            break;
          default:
            break;
        }
      }

      setSearchResults(filteredProperties);
      setIsSearching(false);
      setShowPropertyDisplay(true);
    }, 1000);
  };

  const handleClosePropertyDisplay = () => {
    setShowPropertyDisplay(false);
    setSearchResults([]);
  };

  return (
    <div className="properties-page">
      {/* Hero Section */}
      <div className="properties-hero">
        <img src={propertiesImg} alt="Properties" className="hero-image" />
        <div className="hero-overlay">
          <h1>Explore Properties</h1>
          <p>Discover your perfect home from our extensive collection</p>
        </div>
      </div>

      {/* Search Section */}
      <div className="search-section">
        <PropertySearch onSearch={handleSearch} />
      </div>

      {/* Loading State */}
      {isSearching && (
        <div className="search-loading">
          <div className="loading-spinner"></div>
          <p>Searching for properties...</p>
        </div>
      )}

      {/* Search Results */}
      {showPropertyDisplay && searchResults.length > 0 && (
        <div className="search-results">
          <div className="results-header">
            <h2>Search Results</h2>
            <p>Found {searchResults.length} properties matching your criteria</p>
          </div>
          <PropertyDisplay 
            properties={searchResults}
            onClose={handleClosePropertyDisplay}
            isSearchResults={true}
          />
        </div>
      )}

      {/* No Results */}
      {showPropertyDisplay && searchResults.length === 0 && !isSearching && (
        <div className="no-results">
          <div className="no-results-content">
            <h3>No Properties Found</h3>
            <p>Try adjusting your search criteria or browse all properties</p>
            <button 
              className="browse-all-btn"
              onClick={() => {
                setSearchResults(allProperties);
                setShowPropertyDisplay(true);
              }}
            >
              Browse All Properties
            </button>
          </div>
        </div>
      )}

      {/* Default Property Display */}
      {!showPropertyDisplay && !isSearching && (
        <div className="default-properties">
          <div className="default-header">
            <h2>Featured Properties</h2>
            <p>Explore our handpicked selection of premium properties</p>
          </div>
          <PropertyDisplay 
            properties={allProperties.slice(0, 6)}
            onClose={() => {}}
            isSearchResults={false}
          />
        </div>
      )}
    </div>
  );
};

export default PropertiesPage;
