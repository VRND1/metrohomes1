import React, { useState } from 'react';
// import { useAuth } from '../contexts/AuthContext';
import PropertyService from '../services/propertyService';
import { FaUpload, FaSave, FaTimes, FaSpinner, FaCheck, FaExclamationTriangle } from 'react-icons/fa';
import '../styles/AddListing.css';

const AddListing = ({ onClose, onSave, onSuccess }) => {
  // const { currentUser } = useAuth();
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    price: '',
    type: 'apartment',
    status: 'for-sale',
    currency: 'INR',
    location: {
      address: '',
      city: '',
      state: '',
      zipCode: '',
      country: 'India'
    },
    features: {
      bedrooms: '',
      bathrooms: '',
      parking: '',
      area: '',
      areaUnit: 'sqft',
      yearBuilt: '',
      floors: ''
    },
    amenities: [],
    images: []
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [imageFiles, setImageFiles] = useState([]);
  const [imagePreviews, setImagePreviews] = useState([]);
  const [submitStatus, setSubmitStatus] = useState(null); // 'success', 'error', null

  // Location data
  const locations = [
    { state: "Telangana", city: "Hyderabad", areas: ["Gachibowli", "Banjara Hills", "Jubilee Hills", "Madhapur", "Hitech City", "Kukatpally"] },
    { state: "Karnataka", city: "Bangalore", areas: ["Whitefield", "Electronic City", "Marathahalli", "HSR Layout", "Koramangala", "Indiranagar"] },
    { state: "Maharashtra", city: "Mumbai", areas: ["Bandra", "Andheri", "Powai", "Worli", "Colaba", "Juhu"] },
    { state: "Delhi", city: "New Delhi", areas: ["Connaught Place", "Lajpat Nagar", "Greater Kailash", "Dwarka", "Vasant Vihar", "Saket"] }
  ];

  const propertyTypes = [
    { value: 'apartment', label: 'Apartment' },
    { value: 'house', label: 'House' },
    { value: 'villa', label: 'Villa' },
    { value: 'commercial', label: 'Commercial' },
    { value: 'land', label: 'Land' },
    { value: 'office', label: 'Office' },
    { value: 'shop', label: 'Shop' }
  ];

  const propertyStatuses = [
    { value: 'for-sale', label: 'For Sale' },
    { value: 'for-rent', label: 'For Rent' },
    { value: 'sold', label: 'Sold' },
    { value: 'rented', label: 'Rented' }
  ];

  const availableAmenities = [
    'air-conditioning', 'heating', 'balcony', 'garden', 'pool', 'gym',
    'elevator', 'security', 'parking', 'furnished', 'pet-friendly',
    'wifi', 'cable-tv', 'dishwasher', 'washer', 'dryer'
  ];

  // Check authentication on component mount (disabled for testing)
  // useEffect(() => {
  //   if (!currentUser) {
  //     alert('Please login to add a property listing');
  //     onClose();
  //   }
  // }, [currentUser, onClose]);

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
    
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({
        ...prev,
        [field]: ''
      }));
    }
  };

  const handleLocationChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      location: {
        ...prev.location,
        [field]: value
      }
    }));

    // Reset dependent fields
    if (field === 'state') {
      setFormData(prev => ({
        ...prev,
        location: {
          ...prev.location,
          city: '',
          address: ''
        }
      }));
    } else if (field === 'city') {
      setFormData(prev => ({
        ...prev,
        location: {
          ...prev.location,
          address: ''
        }
      }));
    }

    // Clear location errors
    if (errors[`location.${field}`]) {
      setErrors(prev => ({
        ...prev,
        [`location.${field}`]: ''
      }));
    }
  };

  const handleFeaturesChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      features: {
        ...prev.features,
        [field]: value
      }
    }));

    // Clear feature errors
    if (errors[`features.${field}`]) {
      setErrors(prev => ({
        ...prev,
        [`features.${field}`]: ''
      }));
    }
  };

  const handleAmenityToggle = (amenity) => {
    setFormData(prev => ({
      ...prev,
      amenities: prev.amenities.includes(amenity)
        ? prev.amenities.filter(a => a !== amenity)
        : [...prev.amenities, amenity]
    }));
  };

  const handleImageUpload = (event) => {
    const files = Array.from(event.target.files);
    
    // Validate file count
    if (imageFiles.length + files.length > 5) {
      alert('Maximum 5 images allowed');
      return;
    }

    // Validate each file
    const validFiles = files.filter(file => {
      if (file.size > 5 * 1024 * 1024) { // 5MB limit
        alert(`Image ${file.name} is too large. Maximum size is 5MB.`);
        return false;
      }
      if (!file.type.startsWith('image/')) {
        alert(`File ${file.name} is not an image.`);
        return false;
      }
      return true;
    });

    // Create previews
    validFiles.forEach(file => {
      const reader = new FileReader();
      reader.onload = (e) => {
        setImagePreviews(prev => [...prev, e.target.result]);
      };
      reader.readAsDataURL(file);
    });

    setImageFiles(prev => [...prev, ...validFiles]);
  };

  const removeImage = (index) => {
    setImageFiles(prev => prev.filter((_, i) => i !== index));
    setImagePreviews(prev => prev.filter((_, i) => i !== index));
  };

  const validateForm = () => {
    const newErrors = {};

    // Basic validation
    if (!formData.title.trim()) newErrors.title = 'Title is required';
    if (!formData.description.trim()) newErrors.description = 'Description is required';
    if (!formData.price || formData.price <= 0) newErrors.price = 'Valid price is required';
    if (!formData.type) newErrors.type = 'Property type is required';
    if (!formData.status) newErrors.status = 'Property status is required';

    // Location validation
    if (!formData.location.state) newErrors['location.state'] = 'State is required';
    if (!formData.location.city) newErrors['location.city'] = 'City is required';
    if (!formData.location.address) newErrors['location.address'] = 'Address is required';
    if (!formData.location.zipCode) newErrors['location.zipCode'] = 'ZIP code is required';

    // Features validation
    if (!formData.features.area || formData.features.area <= 0) newErrors['features.area'] = 'Valid area is required';
    if (!formData.features.bedrooms) newErrors['features.bedrooms'] = 'Number of bedrooms is required';
    if (!formData.features.bathrooms) newErrors['features.bathrooms'] = 'Number of bathrooms is required';

    // Image validation
    if (imageFiles.length === 0) newErrors.images = 'At least one property image is required';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Authentication check disabled for testing
    // if (!currentUser) {
    //   alert('Please login to add a property listing');
    //   return;
    // }

    if (!validateForm()) {
      return;
    }

    setLoading(true);
    setSubmitStatus(null);

    try {
      // Get user token (disabled for testing)
      // const token = await currentUser.getIdToken();
      const token = 'test-token'; // Mock token for testing

      // Prepare property data
      const propertyData = {
        ...formData,
        price: parseFloat(formData.price),
        features: {
          ...formData.features,
          area: parseFloat(formData.features.area),
          bedrooms: parseInt(formData.features.bedrooms),
          bathrooms: parseInt(formData.features.bathrooms),
          parking: parseInt(formData.features.parking) || 0,
          yearBuilt: parseInt(formData.features.yearBuilt) || null,
          floors: parseInt(formData.features.floors) || null
        }
      };

      // Upload images first if any
      if (imageFiles.length > 0) {
        try {
          const uploadResponse = await PropertyService.uploadImages(imageFiles, token);
          propertyData.images = uploadResponse.images;
        } catch (uploadError) {
          console.error('Image upload failed:', uploadError);
          // Continue without images if upload fails
          propertyData.images = [];
        }
      }

      // Create property
      const response = await PropertyService.createProperty(propertyData, token);

      setSubmitStatus('success');
      
      // Call success callback
      if (onSuccess) {
        onSuccess(response.property);
      }

      // Auto close after success
      setTimeout(() => {
        onClose();
      }, 2000);

    } catch (error) {
      console.error('Error creating property:', error);
      setSubmitStatus('error');
      
      // Show specific error message
      if (error.message.includes('401')) {
        alert('Authentication failed. Please login again.');
      } else if (error.message.includes('403')) {
        alert('You are not authorized to create properties. Please contact support.');
      } else {
        alert('Failed to create property. Please try again.');
      }
    } finally {
      setLoading(false);
    }
  };

  const getAvailableCities = () => {
    return locations.filter(loc => loc.state === formData.location.state);
  };

  const getAvailableAreas = () => {
    const selectedCity = locations.find(loc => 
      loc.state === formData.location.state && loc.city === formData.location.city
    );
    return selectedCity ? selectedCity.areas : [];
  };

  // Authentication check disabled for testing
  // if (!currentUser) {
  //   return null;
  // }

  return (
    <div className="add-listing-overlay">
      <div className="add-listing-modal">
        <div className="modal-header">
          <h2>Add New Property Listing</h2>
          <button className="close-btn" onClick={onClose} disabled={loading}>
            <FaTimes />
          </button>
        </div>

        {/* Submit Status */}
        {submitStatus && (
          <div className={`submit-status ${submitStatus}`}>
            {submitStatus === 'success' ? (
              <>
                <FaCheck />
                <span>Property created successfully!</span>
              </>
            ) : (
              <>
                <FaExclamationTriangle />
                <span>Failed to create property. Please try again.</span>
              </>
            )}
          </div>
        )}

        <form onSubmit={handleSubmit} className="add-listing-form">
          {/* Basic Information */}
          <div className="form-section">
            <h3>Basic Information</h3>
            
            <div className="form-row">
              <div className="form-group">
                <label>Property Title *</label>
                <input
                  type="text"
                  value={formData.title}
                  onChange={(e) => handleInputChange('title', e.target.value)}
                  placeholder="e.g., Luxury 3BHK Villa in Gachibowli"
                  className={errors.title ? 'error' : ''}
                  disabled={loading}
                />
                {errors.title && <span className="error-message">{errors.title}</span>}
              </div>

              <div className="form-group">
                <label>Property Type *</label>
                <select
                  value={formData.type}
                  onChange={(e) => handleInputChange('type', e.target.value)}
                  className={errors.type ? 'error' : ''}
                  disabled={loading}
                >
                  <option value="">Select property type</option>
                  {propertyTypes.map((type) => (
                    <option key={type.value} value={type.value}>{type.label}</option>
                  ))}
                </select>
                {errors.type && <span className="error-message">{errors.type}</span>}
              </div>

              <div className="form-group">
                <label>Status *</label>
                <select
                  value={formData.status}
                  onChange={(e) => handleInputChange('status', e.target.value)}
                  className={errors.status ? 'error' : ''}
                  disabled={loading}
                >
                  <option value="">Select status</option>
                  {propertyStatuses.map((status) => (
                    <option key={status.value} value={status.value}>{status.label}</option>
                  ))}
                </select>
                {errors.status && <span className="error-message">{errors.status}</span>}
              </div>
            </div>

            <div className="form-group">
              <label>Description *</label>
              <textarea
                value={formData.description}
                onChange={(e) => handleInputChange('description', e.target.value)}
                placeholder="Describe your property in detail..."
                rows="4"
                className={errors.description ? 'error' : ''}
                disabled={loading}
              />
              {errors.description && <span className="error-message">{errors.description}</span>}
            </div>
          </div>

          {/* Location Information */}
          <div className="form-section">
            <h3>Location Information</h3>
            
            <div className="form-row">
              <div className="form-group">
                <label>State *</label>
                <select
                  value={formData.location.state}
                  onChange={(e) => handleLocationChange('state', e.target.value)}
                  className={errors['location.state'] ? 'error' : ''}
                  disabled={loading}
                >
                  <option value="">Select state</option>
                  {locations.map((location, index) => (
                    <option key={index} value={location.state}>{location.state}</option>
                  ))}
                </select>
                {errors['location.state'] && <span className="error-message">{errors['location.state']}</span>}
              </div>

              <div className="form-group">
                <label>City *</label>
                <select
                  value={formData.location.city}
                  onChange={(e) => handleLocationChange('city', e.target.value)}
                  disabled={!formData.location.state || loading}
                  className={errors['location.city'] ? 'error' : ''}
                >
                  <option value="">Select city</option>
                  {getAvailableCities().map((location, index) => (
                    <option key={index} value={location.city}>{location.city}</option>
                  ))}
                </select>
                {errors['location.city'] && <span className="error-message">{errors['location.city']}</span>}
              </div>

              <div className="form-group">
                <label>Area/Locality *</label>
                <select
                  value={formData.location.address}
                  onChange={(e) => handleLocationChange('address', e.target.value)}
                  disabled={!formData.location.city || loading}
                  className={errors['location.address'] ? 'error' : ''}
                >
                  <option value="">Select area</option>
                  {getAvailableAreas().map((area, index) => (
                    <option key={index} value={area}>{area}</option>
                  ))}
                </select>
                {errors['location.address'] && <span className="error-message">{errors['location.address']}</span>}
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>ZIP Code *</label>
                <input
                  type="text"
                  value={formData.location.zipCode}
                  onChange={(e) => handleLocationChange('zipCode', e.target.value)}
                  placeholder="e.g., 500032"
                  className={errors['location.zipCode'] ? 'error' : ''}
                  disabled={loading}
                />
                {errors['location.zipCode'] && <span className="error-message">{errors['location.zipCode']}</span>}
              </div>

              <div className="form-group">
                <label>Country</label>
                <input
                  type="text"
                  value={formData.location.country}
                  onChange={(e) => handleLocationChange('country', e.target.value)}
                  disabled={loading}
                />
              </div>
            </div>
          </div>

          {/* Property Details */}
          <div className="form-section">
            <h3>Property Details</h3>
            
            <div className="form-row">
              <div className="form-group">
                <label>Price (₹) *</label>
                <input
                  type="number"
                  value={formData.price}
                  onChange={(e) => handleInputChange('price', e.target.value)}
                  placeholder="e.g., 8500000"
                  className={errors.price ? 'error' : ''}
                  disabled={loading}
                />
                {errors.price && <span className="error-message">{errors.price}</span>}
              </div>

              <div className="form-group">
                <label>Area *</label>
                <div className="area-input-group">
                  <input
                    type="number"
                    value={formData.features.area}
                    onChange={(e) => handleFeaturesChange('area', e.target.value)}
                    placeholder="e.g., 2500"
                    className={errors['features.area'] ? 'error' : ''}
                    disabled={loading}
                  />
                  <select
                    value={formData.features.areaUnit}
                    onChange={(e) => handleFeaturesChange('areaUnit', e.target.value)}
                    disabled={loading}
                  >
                    <option value="sqft">sq.ft</option>
                    <option value="sqm">sq.m</option>
                    <option value="acres">acres</option>
                  </select>
                </div>
                {errors['features.area'] && <span className="error-message">{errors['features.area']}</span>}
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Bedrooms *</label>
                <select
                  value={formData.features.bedrooms}
                  onChange={(e) => handleFeaturesChange('bedrooms', e.target.value)}
                  className={errors['features.bedrooms'] ? 'error' : ''}
                  disabled={loading}
                >
                  <option value="">Select bedrooms</option>
                  <option value="1">1</option>
                  <option value="2">2</option>
                  <option value="3">3</option>
                  <option value="4">4</option>
                  <option value="5">5+</option>
                </select>
                {errors['features.bedrooms'] && <span className="error-message">{errors['features.bedrooms']}</span>}
              </div>

              <div className="form-group">
                <label>Bathrooms *</label>
                <select
                  value={formData.features.bathrooms}
                  onChange={(e) => handleFeaturesChange('bathrooms', e.target.value)}
                  className={errors['features.bathrooms'] ? 'error' : ''}
                  disabled={loading}
                >
                  <option value="">Select bathrooms</option>
                  <option value="1">1</option>
                  <option value="2">2</option>
                  <option value="3">3</option>
                  <option value="4">4</option>
                  <option value="5">5+</option>
                </select>
                {errors['features.bathrooms'] && <span className="error-message">{errors['features.bathrooms']}</span>}
              </div>

              <div className="form-group">
                <label>Parking Spaces</label>
                <select
                  value={formData.features.parking}
                  onChange={(e) => handleFeaturesChange('parking', e.target.value)}
                  disabled={loading}
                >
                  <option value="0">0</option>
                  <option value="1">1</option>
                  <option value="2">2</option>
                  <option value="3">3</option>
                  <option value="4">4+</option>
                </select>
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Year Built</label>
                <input
                  type="number"
                  value={formData.features.yearBuilt}
                  onChange={(e) => handleFeaturesChange('yearBuilt', e.target.value)}
                  placeholder="e.g., 2020"
                  min="1900"
                  max={new Date().getFullYear()}
                  disabled={loading}
                />
              </div>

              <div className="form-group">
                <label>Floors</label>
                <input
                  type="number"
                  value={formData.features.floors}
                  onChange={(e) => handleFeaturesChange('floors', e.target.value)}
                  placeholder="e.g., 2"
                  min="1"
                  disabled={loading}
                />
              </div>
            </div>
          </div>

          {/* Property Amenities */}
          <div className="form-section">
            <h3>Property Amenities</h3>
            <div className="amenities-grid">
              {availableAmenities.map((amenity, index) => (
                <label key={index} className="amenity-checkbox">
                  <input
                    type="checkbox"
                    checked={formData.amenities.includes(amenity)}
                    onChange={() => handleAmenityToggle(amenity)}
                    disabled={loading}
                  />
                  <span>{amenity.replace('-', ' ').replace(/\b\w/g, l => l.toUpperCase())}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Property Images */}
          <div className="form-section">
            <h3>Property Images *</h3>
            <div className="image-upload-container">
              <div className="image-upload-area">
                <input
                  type="file"
                  accept="image/*"
                  multiple
                  onChange={handleImageUpload}
                  id="image-upload"
                  className="hidden"
                  disabled={loading}
                />
                <label htmlFor="image-upload" className="upload-label">
                  <div className="upload-placeholder">
                    <FaUpload className="upload-icon" />
                    <p>Click to upload property images</p>
                    <span>Max 5 images, 5MB each</span>
                  </div>
                </label>
              </div>
              
              {/* Image Previews */}
              {imagePreviews.length > 0 && (
                <div className="image-previews">
                  {imagePreviews.map((preview, index) => (
                    <div key={index} className="image-preview-item">
                      <img src={preview} alt={`Preview ${index + 1}`} />
                      <button
                        type="button"
                        className="remove-image-btn"
                        onClick={() => removeImage(index)}
                        disabled={loading}
                      >
                        <FaTimes />
                      </button>
                    </div>
                  ))}
                </div>
              )}
              
              {errors.images && <span className="error-message">{errors.images}</span>}
            </div>
          </div>

          {/* Form Actions */}
          <div className="form-actions">
            <button type="button" className="cancel-btn" onClick={onClose} disabled={loading}>
              Cancel
            </button>
            <button type="submit" className="save-btn" disabled={loading}>
              {loading ? (
                <>
                  <FaSpinner className="spinner" />
                  Creating...
                </>
              ) : (
                <>
                  <FaSave />
                  Create Listing
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddListing; 