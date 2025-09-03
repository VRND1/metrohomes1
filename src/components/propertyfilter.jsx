import React, { useState } from "react";

const PropertyFilter = () => {
  const [location, setLocation] = useState("");
  const [propertyType, setPropertyType] = useState("");
  const [rentRange, setRentRange] = useState("");

  const handleSearch = () => {
    alert(`Searching for:
    Location: ${location}
    Property Type: ${propertyType}
    Rent Range: ${rentRange}`);
  };

  return (
    <div style={{ display: "flex", gap: "20px", alignItems: "center" }}>
      
      {/* Location Dropdown */}
      <div>
        <label style={{ fontWeight: "bold", display: "block" }}>Locations</label>
        <select
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          style={{ padding: "6px", minWidth: "180px" }}
        >
          <option value="">Select your city</option>
          <option value="Hyderabad">Hyderabad</option>
          <option value="Bangalore">Bangalore</option>
          <option value="Mumbai">Mumbai</option>
        </select>
      </div>

      {/* Property Type Dropdown */}
      <div>
        <label style={{ fontWeight: "bold", display: "block" }}>Property Type</label>
        <select
          value={propertyType}
          onChange={(e) => setPropertyType(e.target.value)}
          style={{ padding: "6px", minWidth: "180px" }}
        >
          <option value="">Select property type</option>
          <option value="Residential">Residential</option>
          <option value="Commercial">Commercial</option>
          <option value="Independent Villas">Independent Villas</option>
          <option value="Gated Community">Gated Community</option>
        </select>
      </div>

      {/* Rent Range Dropdown */}
      <div>
        <label style={{ fontWeight: "bold", display: "block" }}>Rent Range</label>
        <select
          value={rentRange}
          onChange={(e) => setRentRange(e.target.value)}
          style={{ padding: "6px", minWidth: "180px" }}
        >
          <option value="">Select rent range</option>
          <option value="Below 20,000">Below ₹20,000</option>
          <option value="20,000 - 50,000">₹20,000 - ₹50,000</option>
          <option value="Above 50,000">Above ₹50,000</option>
        </select>
      </div>

      {/* Search Button */}
      <button
        onClick={handleSearch}
        style={{
          backgroundColor: "#4d6cff",
          color: "white",
          padding: "8px 16px",
          border: "none",
          borderRadius: "4px",
          cursor: "pointer",
        }}
      >
        Search
      </button>
    </div>
  );
};

export default PropertyFilter;
