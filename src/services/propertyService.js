// Property Service - Handles all property-related API calls
const API_BASE_URL = 'http://localhost:5000/api';

class PropertyService {
  // Get all properties
  static async getAllProperties(filters = {}) {
    try {
      const queryParams = new URLSearchParams();
      
      // Add filters to query params
      Object.keys(filters).forEach(key => {
        if (filters[key]) {
          queryParams.append(key, filters[key]);
        }
      });

      const response = await fetch(`${API_BASE_URL}/properties?${queryParams}`);
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data = await response.json();
      return data;
    } catch (error) {
      console.error('Error fetching properties:', error);
      throw error;
    }
  }

  // Get single property by ID
  static async getPropertyById(id) {
    try {
      const response = await fetch(`${API_BASE_URL}/properties/${id}`);
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data = await response.json();
      return data;
    } catch (error) {
      console.error('Error fetching property:', error);
      throw error;
    }
  }

  // Create new property
  static async createProperty(propertyData, token) {
    try {
      const response = await fetch(`${API_BASE_URL}/properties`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(propertyData)
      });
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data = await response.json();
      return data;
    } catch (error) {
      console.error('Error creating property:', error);
      throw error;
    }
  }

  // Update property
  static async updateProperty(id, propertyData, token) {
    try {
      const response = await fetch(`${API_BASE_URL}/properties/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(propertyData)
      });
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data = await response.json();
      return data;
    } catch (error) {
      console.error('Error updating property:', error);
      throw error;
    }
  }

  // Delete property
  static async deleteProperty(id, token) {
    try {
      const response = await fetch(`${API_BASE_URL}/properties/${id}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data = await response.json();
      return data;
    } catch (error) {
      console.error('Error deleting property:', error);
      throw error;
    }
  }

  // Search properties with advanced filters
  static async searchProperties(searchParams) {
    try {
      const queryParams = new URLSearchParams();
      
      // Add search parameters
      Object.keys(searchParams).forEach(key => {
        if (searchParams[key]) {
          queryParams.append(key, searchParams[key]);
        }
      });

      const response = await fetch(`${API_BASE_URL}/properties/search?${queryParams}`);
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data = await response.json();
      return data;
    } catch (error) {
      console.error('Error searching properties:', error);
      throw error;
    }
  }

  // Get properties by user (for sellers/agents)
  static async getPropertiesByUser(token) {
    try {
      const response = await fetch(`${API_BASE_URL}/properties/my-properties`, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data = await response.json();
      return data;
    } catch (error) {
      console.error('Error fetching user properties:', error);
      throw error;
    }
  }

  // Toggle favorite property
  static async toggleFavorite(propertyId, token) {
    try {
      const response = await fetch(`${API_BASE_URL}/properties/${propertyId}/favorite`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data = await response.json();
      return data;
    } catch (error) {
      console.error('Error toggling favorite:', error);
      throw error;
    }
  }

  // Get favorite properties
  static async getFavoriteProperties(token) {
    try {
      const response = await fetch(`${API_BASE_URL}/properties/favorites`, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data = await response.json();
      return data;
    } catch (error) {
      console.error('Error fetching favorite properties:', error);
      throw error;
    }
  }

  // Get featured properties
  static async getFeaturedProperties() {
    try {
      const response = await fetch(`${API_BASE_URL}/properties/featured`);
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data = await response.json();
      return data;
    } catch (error) {
      console.error('Error fetching featured properties:', error);
      throw error;
    }
  }

  // Get properties by type
  static async getPropertiesByType(type) {
    try {
      const response = await fetch(`${API_BASE_URL}/properties/type/${type}`);
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data = await response.json();
      return data;
    } catch (error) {
      console.error('Error fetching properties by type:', error);
      throw error;
    }
  }

  // Get properties by location
  static async getPropertiesByLocation(city, state) {
    try {
      const response = await fetch(`${API_BASE_URL}/properties/location?city=${city}&state=${state}`);
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data = await response.json();
      return data;
    } catch (error) {
      console.error('Error fetching properties by location:', error);
      throw error;
    }
  }

  // Upload property images
  static async uploadImages(files, token) {
    try {
      const formData = new FormData();
      files.forEach(file => {
        formData.append('images', file);
      });

      const response = await fetch(`${API_BASE_URL}/properties/upload-images`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`
        },
        body: formData
      });
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data = await response.json();
      return data;
    } catch (error) {
      console.error('Error uploading images:', error);
      throw error;
    }
  }

  // Get property statistics
  static async getPropertyStats() {
    try {
      const response = await fetch(`${API_BASE_URL}/properties/stats`);
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data = await response.json();
      return data;
    } catch (error) {
      console.error('Error fetching property stats:', error);
      throw error;
    }
  }

  // Format price for display
  static formatPrice(price, currency = 'INR') {
    if (currency === 'INR') {
      if (price >= 10000000) {
        return `₹${(price / 10000000).toFixed(1)} Cr`;
      } else if (price >= 100000) {
        return `₹${(price / 100000).toFixed(1)} L`;
      } else {
        return `₹${price.toLocaleString()}`;
      }
    }
    return `${currency} ${price.toLocaleString()}`;
  }

  // Format area for display
  static formatArea(area, unit = 'sqft') {
    return `${area.toLocaleString()} ${unit}`;
  }

  // Get price per square foot
  static getPricePerSqFt(price, area) {
    if (!area || area === 0) return 0;
    return Math.round(price / area);
  }

  // Validate property data
  static validatePropertyData(data) {
    const errors = {};

    if (!data.title || data.title.trim().length < 5) {
      errors.title = 'Title must be at least 5 characters long';
    }

    if (!data.description || data.description.trim().length < 20) {
      errors.description = 'Description must be at least 20 characters long';
    }

    if (!data.price || data.price <= 0) {
      errors.price = 'Price must be greater than 0';
    }

    if (!data.location || !data.location.city || !data.location.state) {
      errors.location = 'Location details are required';
    }

    if (!data.type) {
      errors.type = 'Property type is required';
    }

    if (!data.status) {
      errors.status = 'Property status is required';
    }

    return {
      isValid: Object.keys(errors).length === 0,
      errors
    };
  }
}

export default PropertyService;
