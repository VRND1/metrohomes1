import React, { useState } from 'react';
import { FaSearch, FaTimes } from 'react-icons/fa';

const PropertySearchSimple = ({ onSearch }) => {
  const [filters, setFilters] = useState({
    location: '',
    propertyType: '',
    priceRange: '',
    keyword: ''
  });

  const handleSearch = () => {
    console.log('Search triggered with filters:', filters);
    onSearch(filters);
  };

  const handleFilterChange = (filterType, value) => {
    setFilters(prev => ({
      ...prev,
      [filterType]: value
    }));
  };

  const clearFilters = () => {
    setFilters({
      location: '',
      propertyType: '',
      priceRange: '',
      keyword: ''
    });
    onSearch({});
  };

  return (
    <div className="property-search-container">
      <div className="search-header">
        <h2>Find Your Perfect Property</h2>
        <p>Search from thousands of verified properties</p>
      </div>

      <div className="main-search-section">
        <div className="search-filters-row">
          <div className="filter-group">
            <label>Locations</label>
                         <select 
               value={filters.location}
               onChange={(e) => handleFilterChange('location', e.target.value)}
               className="filter-select"
             >
               <option value="">Select your city</option>
               <option value="Telangana > Hyderabad > Gachibowli">Gachibowli, Hyderabad</option>
               <option value="Telangana > Hyderabad > Banjara Hills">Banjara Hills, Hyderabad</option>
               <option value="Telangana > Hyderabad > Jubilee Hills">Jubilee Hills, Hyderabad</option>
               <option value="Telangana > Hyderabad > Madhapur">Madhapur, Hyderabad</option>
               <option value="Telangana > Hyderabad > Hitech City">Hitech City, Hyderabad</option>
               <option value="Karnataka > Bangalore > Whitefield">Whitefield, Bangalore</option>
               <option value="Karnataka > Bangalore > Electronic City">Electronic City, Bangalore</option>
               <option value="Karnataka > Bangalore > Koramangala">Koramangala, Bangalore</option>
             </select>
          </div>

                     <div className="filter-group">
             <label>Property Type</label>
             <select 
               value={filters.propertyType}
               onChange={(e) => handleFilterChange('propertyType', e.target.value)}
               className="filter-select"
             >
               <option value="">Select property type</option>
               <option value="Residential">Residential</option>
               <option value="Commercial">Commercial</option>
               <option value="Independent Villas">Independent Villas</option>
               <option value="Gated Community">Gated Community</option>
               <option value="Apartment">Apartment</option>
               <option value="Villa">Villa</option>
               <option value="Plot">Plot</option>
             </select>
           </div>

           <div className="filter-group">
             <label>Price Range</label>
             <select 
               value={filters.priceRange}
               onChange={(e) => handleFilterChange('priceRange', e.target.value)}
               className="filter-select"
             >
               <option value="">Select price range</option>
               <option value="Under ₹50 Lakhs">Under ₹50 Lakhs</option>
               <option value="₹50 Lakhs - ₹1 Crore">₹50 Lakhs - ₹1 Crore</option>
               <option value="₹1 Crore - ₹2 Crores">₹1 Crore - ₹2 Crores</option>
               <option value="₹2 Crores - ₹5 Crores">₹2 Crores - ₹5 Crores</option>
               <option value="₹5 Crores - ₹10 Crores">₹5 Crores - ₹10 Crores</option>
               <option value="₹10 Crores+">₹10 Crores+</option>
             </select>
           </div>

           <button className="search-btn" onClick={handleSearch}>
             <FaSearch /> Search
           </button>
           
           <button className="clear-btn" onClick={clearFilters}>
             <FaTimes /> Clear
           </button>
        </div>
      </div>
    </div>
  );
};

export default PropertySearchSimple; 