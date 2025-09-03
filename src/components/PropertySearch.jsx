import React, { useState, useEffect, useRef } from 'react';
import { FaSearch, FaMapMarkerAlt, FaHome, FaSort, FaFilter } from 'react-icons/fa';
import '../styles/PropertySearch.css';

const PropertySearch = ({ onSearch }) => {
  const [filters, setFilters] = useState({
    location: '',
    propertyType: '',
    areaRange: '',
    facingDirection: '',
    sortBy: '',
    priceRange: '',
    keyword: ''
  });

  const [isFiltersVisible, setIsFiltersVisible] = useState(false);
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const [showDefaultSuggestions, setShowDefaultSuggestions] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const searchRef = useRef(null);

  // Filter options
  const locations = [
    { state: "Telangana", city: "Hyderabad", areas: ["Gachibowli", "Banjara Hills", "Jubilee Hills", "Madhapur", "Hitech City", "Kukatpally"] },
    { state: "Karnataka", city: "Bangalore", areas: ["Whitefield", "Electronic City", "Marathahalli", "HSR Layout", "Koramangala", "Indiranagar"] }
  ];

  const propertyTypes = [
    "Residential",
    "Commercial", 
    "Independent Villas",
    "Gated Community",
    "Apartment",
    "Villa",
    "Plot",
    "Office Space",
    "Shop",
    "Warehouse"
  ];

  const areaRanges = [
    "0 – 100 sq.yards",
    "100 – 150 sq.yards", 
    "150 – 250 sq.yards",
    "250 – 500 sq.yards",
    "500 – 1000 sq.yards",
    "1000 – 2000 sq.yards",
    "2000 – 5000 sq.yards",
    "5000+ sq.yards"
  ];

  const facingDirections = [
    "North",
    "East", 
    "South",
    "West",
    "North-East",
    "South-East",
    "North-West",
    "South-West"
  ];

  const sortOptions = [
    "Price: Low to High",
    "Price: High to Low",
    "Area: Low to High",
    "Area: High to Low",
    "Newest First",
    "Oldest First"
  ];

  const priceRanges = [
    "Under ₹50 Lakhs",
    "₹50 Lakhs - ₹1 Crore",
    "₹1 Crore - ₹2 Crores",
    "₹2 Crores - ₹5 Crores",
    "₹5 Crores - ₹10 Crores",
    "₹10 Crores+"
  ];

  // Search data for universal search
  const searchLocations = [
    { area: "Gachibowli", city: "Hyderabad", state: "Telangana" },
    { area: "Banjara Hills", city: "Hyderabad", state: "Telangana" },
    { area: "Jubilee Hills", city: "Hyderabad", state: "Telangana" },
    { area: "Madhapur", city: "Hyderabad", state: "Telangana" },
    { area: "Hitech City", city: "Hyderabad", state: "Telangana" },
    { area: "Kukatpally", city: "Hyderabad", state: "Telangana" },
    { area: "Whitefield", city: "Bangalore", state: "Karnataka" },
    { area: "Electronic City", city: "Bangalore", state: "Karnataka" },
    { area: "Marathahalli", city: "Bangalore", state: "Karnataka" },
    { area: "HSR Layout", city: "Bangalore", state: "Karnataka" },
    { area: "Koramangala", city: "Bangalore", state: "Karnataka" },
    { area: "Indiranagar", city: "Bangalore", state: "Karnataka" }
  ];

  const searchKeywords = [
    "3BHK", "2BHK", "4BHK", "5BHK",
    "Gated Community", "Swimming Pool", "Garden",
    "Parking", "Security", "24/7 Water",
    "Home Theater", "Gym", "Servant Quarters",
    "Balcony", "Modular Kitchen", "Lift",
    "Power Backup", "Rain Water Harvesting"
  ];

  const popularSearches = [
    "3BHK in Gachibowli",
    "Gated Community in Banjara Hills",
    "Independent Villas in Jubilee Hills",
    "2BHK in Whitefield",
    "Commercial Space in Hitech City",
    "Residential Plots in Madhapur"
  ];

  const handleFilterChange = (filterType, value) => {
    setFilters(prev => ({
      ...prev,
      [filterType]: value
    }));
  };

  const handleSearch = () => {
    onSearch(filters);
  };

  const clearFilters = () => {
    setFilters({
      location: '',
      propertyType: '',
      areaRange: '',
      facingDirection: '',
      sortBy: '',
      priceRange: '',
      keyword: ''
    });
    setSearchQuery('');
  };

  const getSelectedLocation = () => {
    if (!filters.location) return "Select your city";
    
    const [state, city, area] = filters.location.split(' > ');
    return area || city || state || "Select your city";
  };

  // Universal search functionality
  const locationSuggestions = searchLocations.filter(location => 
    searchQuery && (
      location.area.toLowerCase().includes(searchQuery.toLowerCase()) ||
      location.city.toLowerCase().includes(searchQuery.toLowerCase()) ||
      location.state.toLowerCase().includes(searchQuery.toLowerCase())
    )
  ).slice(0, 5);

  const propertyTypeSuggestions = propertyTypes.filter(type => 
    searchQuery && type.toLowerCase().includes(searchQuery.toLowerCase())
  ).slice(0, 5);

  const keywordSuggestions = searchKeywords.filter(keyword => 
    searchQuery && keyword.toLowerCase().includes(searchQuery.toLowerCase())
  ).slice(0, 5);

  const handleLocationSelect = (location) => {
    setSearchQuery(`${location.area}, ${location.city}`);
    setIsSearchFocused(false);
    // Update filters with selected location
    const locationValue = `${location.state} > ${location.city} > ${location.area}`;
    handleFilterChange('location', locationValue);
    console.log(`Selected location: ${location.area}, ${location.city}, ${location.state}`);
  };

  const handlePropertyTypeSelect = (type) => {
    setSearchQuery(type);
    setIsSearchFocused(false);
    // Update filters with selected property type
    handleFilterChange('propertyType', type);
    console.log(`Selected property type: ${type}`);
  };

  const handleKeywordSelect = (keyword) => {
    setSearchQuery(keyword);
    setIsSearchFocused(false);
    // Update filters with keyword search
    handleFilterChange('keyword', keyword);
    console.log(`Selected keyword: ${keyword}`);
  };

  const handlePopularSearchSelect = (search) => {
    setSearchQuery(search);
    setIsSearchFocused(false);
    // Parse popular search and update filters
    if (search.includes("3BHK")) {
      handleFilterChange('propertyType', 'Residential');
    } else if (search.includes("Gated Community")) {
      handleFilterChange('propertyType', 'Gated Community');
    } else if (search.includes("Independent Villas")) {
      handleFilterChange('propertyType', 'Independent Villas');
    } else if (search.includes("Commercial")) {
      handleFilterChange('propertyType', 'Commercial');
    }
    
    // Extract location from popular search
    const locationMatch = search.match(/in\s+([^,\s]+)/);
    if (locationMatch) {
      const area = locationMatch[1];
      const location = searchLocations.find(loc => loc.area === area);
      if (location) {
        const locationValue = `${location.state} > ${location.city} > ${location.area}`;
        handleFilterChange('location', locationValue);
      }
    }
    
    console.log(`Selected popular search: ${search}`);
  };

  // Show default suggestions when search is focused but no query
  useEffect(() => {
    if (isSearchFocused && !searchQuery) {
      setShowDefaultSuggestions(true);
    } else {
      setShowDefaultSuggestions(false);
    }
  }, [isSearchFocused, searchQuery]);

  // Close search suggestions when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (searchRef.current && !searchRef.current.contains(event.target)) {
        setIsSearchFocused(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  return (
    <div className="property-search-container">
      <div className="search-header">
        <h2>Find Your Perfect Property</h2>
        <p>Search from thousands of verified properties</p>
      </div>

      {/* Main Search and Filter Section */}
      <div className="main-search-section">
        <div className="search-filters-row">
          {/* Location Filter */}
          <div className="filter-group">
            <label>
              <FaMapMarkerAlt className="filter-icon" />
              Locations
            </label>
            <select 
              value={filters.location}
              onChange={(e) => handleFilterChange('location', e.target.value)}
              className="filter-select"
            >
              <option value="">Select your city</option>
              {locations.map((location, index) => (
                <optgroup key={index} label={`${location.state} > ${location.city}`}>
                  {location.areas.map((area, areaIndex) => (
                    <option key={areaIndex} value={`${location.state} > ${location.city} > ${area}`}>
                      {area}
                    </option>
                  ))}
                </optgroup>
              ))}
            </select>
          </div>

          {/* Property Type Filter */}
          <div className="filter-group">
            <label>
              <FaHome className="filter-icon" />
              Property Type
            </label>
            <select 
              value={filters.propertyType}
              onChange={(e) => handleFilterChange('propertyType', e.target.value)}
              className="filter-select"
            >
              <option value="">Select property type</option>
              {propertyTypes.map((type, index) => (
                <option key={index} value={type}>{type}</option>
              ))}
            </select>
          </div>

          {/* Price Range Filter */}
          <div className="filter-group">
            <label>
              <FaSort className="filter-icon" />
              Price Range
            </label>
            <select 
              value={filters.priceRange}
              onChange={(e) => handleFilterChange('priceRange', e.target.value)}
              className="filter-select"
            >
              <option value="">Select price range</option>
              {priceRanges.map((range, index) => (
                <option key={index} value={range}>{range}</option>
              ))}
            </select>
          </div>

          {/* Search Button */}
          <button className="search-btn" onClick={handleSearch}>
            <FaSearch /> Search
          </button>
        </div>

        {/* Advanced Filters Toggle */}
        <div className="advanced-filters-toggle">
          <button 
            className="toggle-btn"
            onClick={() => setIsFiltersVisible(!isFiltersVisible)}
          >
            <FaFilter /> Advanced Filters
          </button>
        </div>

        {/* Advanced Filters */}
        {isFiltersVisible && (
          <div className="advanced-filters">
            <div className="advanced-filters-row">
              {/* Area Range Filter */}
              <div className="filter-group">
                <label>Area Range</label>
                <div className="area-range-options">
                  {areaRanges.map((range, index) => (
                    <label key={index} className="area-checkbox">
                      <input
                        type="checkbox"
                        checked={filters.areaRange === range}
                        onChange={(e) => handleFilterChange('areaRange', e.target.checked ? range : '')}
                      />
                      <span>{range}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Facing Direction Filter */}
              <div className="filter-group">
                <label>Facing Direction</label>
                <select 
                  value={filters.facingDirection}
                  onChange={(e) => handleFilterChange('facingDirection', e.target.value)}
                  className="filter-select"
                >
                  <option value="">Select facing direction</option>
                  {facingDirections.map((direction, index) => (
                    <option key={index} value={direction}>{direction}</option>
                  ))}
                </select>
              </div>

              {/* Sort By Filter */}
              <div className="filter-group">
                <label>Sort By</label>
                <select 
                  value={filters.sortBy}
                  onChange={(e) => handleFilterChange('sortBy', e.target.value)}
                  className="filter-select"
                >
                  <option value="">Select sorting option</option>
                  {sortOptions.map((option, index) => (
                    <option key={index} value={option}>{option}</option>
                  ))}
                </select>
              </div>

              {/* Clear Filters Button */}
              <button className="clear-btn" onClick={clearFilters}>
                Clear All Filters
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Universal Search Bar */}
      <div className="universal-search-section">
        <div className="universal-search-container" ref={searchRef}>
          <div className="search-input-wrapper">
            <FaSearch className="search-icon" />
            <input
              type="text"
              placeholder="Search properties, locations, keywords... (e.g., 3BHK Gated Community in Gachibowli)"
              className="universal-search-input"
              onFocus={() => setIsSearchFocused(true)}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            {searchQuery && (
              <button 
                className="clear-search"
                onClick={() => setSearchQuery('')}
              >
                ×
              </button>
            )}
          </div>
          
          {/* Search Suggestions Dropdown */}
          {isSearchFocused && (searchQuery || showDefaultSuggestions) && (
            <div className="search-suggestions">
              {/* Location Suggestions */}
              {locationSuggestions.length > 0 && (
                <div className="suggestion-section">
                  <h4>📍 Locations</h4>
                  {locationSuggestions.map((location, index) => (
                    <div 
                      key={index} 
                      className="suggestion-item location-item"
                      onClick={() => handleLocationSelect(location)}
                    >
                      <span className="location-hierarchy">
                        {location.area}, {location.city}, {location.state}
                      </span>
                    </div>
                  ))}
                </div>
              )}

              {/* Property Type Suggestions */}
              {propertyTypeSuggestions.length > 0 && (
                <div className="suggestion-section">
                  <h4>🏠 Property Types</h4>
                  {propertyTypeSuggestions.map((type, index) => (
                    <div 
                      key={index} 
                      className="suggestion-item property-item"
                      onClick={() => handlePropertyTypeSelect(type)}
                    >
                      <span>{type}</span>
                    </div>
                  ))}
                </div>
              )}

              {/* Keyword Suggestions */}
              {keywordSuggestions.length > 0 && (
                <div className="suggestion-section">
                  <h4>🔍 Keywords</h4>
                  {keywordSuggestions.map((keyword, index) => (
                    <div 
                      key={index} 
                      className="suggestion-item keyword-item"
                      onClick={() => handleKeywordSelect(keyword)}
                    >
                      <span>{keyword}</span>
                    </div>
                  ))}
                </div>
              )}

              {/* Default Suggestions when no search query */}
              {!searchQuery && showDefaultSuggestions && (
                <div className="suggestion-section">
                  <h4>🔥 Popular Searches</h4>
                  {popularSearches.map((search, index) => (
                    <div 
                      key={index} 
                      className="suggestion-item popular-item"
                      onClick={() => handlePopularSearchSelect(search)}
                    >
                      <span>{search}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Active Filters Display */}
      {(filters.location || filters.propertyType || filters.areaRange || filters.facingDirection || filters.priceRange) && (
        <div className="active-filters">
          <h4>Active Filters:</h4>
          <div className="filter-tags">
            {filters.location && (
              <span className="filter-tag">
                Location: {getSelectedLocation()}
                <button onClick={() => handleFilterChange('location', '')}>×</button>
              </span>
            )}
            {filters.propertyType && (
              <span className="filter-tag">
                Type: {filters.propertyType}
                <button onClick={() => handleFilterChange('propertyType', '')}>×</button>
              </span>
            )}
            {filters.areaRange && (
              <span className="filter-tag">
                Area: {filters.areaRange}
                <button onClick={() => handleFilterChange('areaRange', '')}>×</button>
              </span>
            )}
            {filters.facingDirection && (
              <span className="filter-tag">
                Facing: {filters.facingDirection}
                <button onClick={() => handleFilterChange('facingDirection', '')}>×</button>
              </span>
            )}
            {filters.priceRange && (
              <span className="filter-tag">
                Price: {filters.priceRange}
                <button onClick={() => handleFilterChange('priceRange', '')}>×</button>
              </span>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default PropertySearch; 