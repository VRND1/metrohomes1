import React, { useState } from "react";
import "./Sellpage.css";
import { FaUpload, FaMapMarkerAlt, FaPhone, FaEnvelope, FaPlus } from "react-icons/fa";

const SellPage = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    location: "",
    propertyType: "",
    expectedPrice: "",
    description: ""
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.phone || !formData.location || !formData.propertyType || !formData.expectedPrice) {
      alert("Please fill in all required fields.");
      return;
    }
    alert("Thank you! We'll contact you soon to discuss your property listing.");
    setFormData({
      name: "",
      email: "",
      phone: "",
      location: "",
      propertyType: "",
      expectedPrice: "",
      description: ""
    });
  };

  const scrollToForm = () => {
    const formSection = document.querySelector('.sell-form-section');
    if (formSection) {
      formSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="sell-page">
      <div className="sell-hero-section">
        <div className="sell-hero-content">
          <h1>Sell Your Property Fast</h1>
          <p>Get the best value for your property with our expert assistance</p>
          
          <button className="add-property-btn" onClick={scrollToForm}>
            <FaPlus /> Add Your Property
          </button>
          
          <div className="hero-stats">
            <div className="stat">
              <h3>15 Days</h3>
              <p>Average Time to Sell</p>
            </div>
            <div className="stat">
              <h3>95%</h3>
              <p>Success Rate</p>
            </div>
            <div className="stat">
              <h3>₹2.5Cr+</h3>
              <p>Average Sale Value</p>
            </div>
          </div>
        </div>
      </div>

      <div className="sell-form-section">
        <div className="form-container">
          <h2>List Your Property</h2>
          <p>Fill out the form below and our experts will get back to you within 24 hours</p>
          
          <form className="sell-form" onSubmit={handleSubmit}>
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="name">Full Name *</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="email">Email Address *</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="phone">Phone Number *</label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="location">Property Location *</label>
                <select
                  id="location"
                  name="location"
                  value={formData.location}
                  onChange={handleInputChange}
                  required
                >
                  <option value="">Select Location</option>
                  <option value="Hyderabad">Hyderabad</option>
                  <option value="Bangalore">Bangalore</option>
                  <option value="Mumbai">Mumbai</option>
                  <option value="Delhi">Delhi</option>
                  <option value="Chennai">Chennai</option>
                </select>
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="propertyType">Property Type *</label>
                <select
                  id="propertyType"
                  name="propertyType"
                  value={formData.propertyType}
                  onChange={handleInputChange}
                  required
                >
                  <option value="">Select Property Type</option>
                  <option value="Apartment">Apartment</option>
                  <option value="Villa">Villa</option>
                  <option value="Independent House">Independent House</option>
                  <option value="Plot">Plot</option>
                  <option value="Commercial">Commercial</option>
                </select>
              </div>
              <div className="form-group">
                <label htmlFor="expectedPrice">Expected Price *</label>
                <input
                  type="text"
                  id="expectedPrice"
                  name="expectedPrice"
                  value={formData.expectedPrice}
                  onChange={handleInputChange}
                  placeholder="e.g., ₹50 Lakhs"
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="description">Property Description</label>
              <textarea
                id="description"
                name="description"
                value={formData.description}
                onChange={handleInputChange}
                rows="4"
                placeholder="Describe your property, amenities, and any special features..."
              ></textarea>
            </div>

            <button type="submit" className="submit-btn">
              <FaUpload /> Submit Property
            </button>
          </form>
        </div>
      </div>

      <div className="benefits-section">
        <h2>Why Sell with Metro Homes?</h2>
        <div className="benefits-grid">
          <div className="benefit-card">
            <div className="benefit-icon">📈</div>
            <h3>Maximum Value</h3>
            <p>Get the best market price with our expert valuation and marketing strategies.</p>
          </div>
          <div className="benefit-card">
            <div className="benefit-icon">⚡</div>
            <h3>Quick Sale</h3>
            <p>Our extensive buyer network ensures faster property sales.</p>
          </div>
          <div className="benefit-card">
            <div className="benefit-icon">📋</div>
            <h3>Complete Support</h3>
            <p>From listing to closing, we handle all documentation and legal processes.</p>
          </div>
          <div className="benefit-card">
            <div className="benefit-icon">🎯</div>
            <h3>Targeted Marketing</h3>
            <p>Reach genuine buyers through our multi-channel marketing approach.</p>
          </div>
        </div>
      </div>

      <div className="contact-section">
        <h2>Need Immediate Assistance?</h2>
        <p>Our property experts are available 24/7 to help you</p>
        <div className="contact-methods">
          <div className="contact-method">
            <FaPhone className="contact-icon" />
            <h3>Call Us</h3>
            <p>+91 98765 43210</p>
          </div>
          <div className="contact-method">
            <FaEnvelope className="contact-icon" />
            <h3>Email Us</h3>
            <p>sell@metrohomes.com</p>
          </div>
          <div className="contact-method">
            <FaMapMarkerAlt className="contact-icon" />
            <h3>Visit Us</h3>
            <p>123 Metro Plaza, Hyderabad</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SellPage;
