import React, { useState, useEffect } from "react";
import { Search, MapPin, Home, DollarSign, ArrowRight, Star, Users, Award, TrendingUp, X, Phone, Mail, MapPin as MapPinIcon, Facebook, Twitter, Instagram, Linkedin, Youtube } from "lucide-react";
import { useNavigate } from "react-router-dom";
import "../styles/Homepage.css";

export default function HeroSection() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("rent");
  const [location, setLocation] = useState("");
  const [propertyType, setPropertyType] = useState("");
  const [rentRange, setRentRange] = useState("");
  const [showPropertyDisplay, setShowPropertyDisplay] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);

  // Mock PropertyDisplay component for demo
  const PropertyDisplay = ({ onClose }) => (
    <div className="modal-content">
      <div className="modal-header">
        <h3 className="modal-title">Property Listings</h3>
        <button onClick={onClose} className="modal-close">
          <X size={20} />
        </button>
      </div>
      <div className="property-list">
        <div className="property-item">
          <h4 className="property-title">Luxury Villa in Banjara Hills</h4>
          <p className="property-details">₹2.5 Crores • 4 BHK • 3500 sq ft</p>
        </div>
        <div className="property-item">
          <h4 className="property-title">Modern Apartment in Gachibowli</h4>
          <p className="property-details">₹1.2 Crores • 3 BHK • 2100 sq ft</p>
        </div>
      </div>
    </div>
  );



  const backgroundImages = [
    "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80",
    "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?ixlib=rb-4.0.3&auto=format&fit=crop&w=2075&q=80",
    "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?ixlib=rb-4.0.3&auto=format&fit=crop&w=2053&q=80"
  ];

  const stats = [
    { icon: Home, value: "15K+", label: "Properties Listed" },
    { icon: Users, value: "25K+", label: "Happy Customers" },
    { icon: Award, value: "98%", label: "Success Rate" },
    { icon: TrendingUp, value: "₹500Cr+", label: "Property Value" }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % backgroundImages.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [backgroundImages.length]);

  const handleSearch = () => {
    if (!location || !propertyType || !rentRange) {
      alert("Please select all fields before searching.");
      return;
    }
    // Mock search functionality
    console.log(`Searching for ${activeTab} properties:`, {
      location,
      propertyType,
      rentRange
    });
    alert(`Searching for ${activeTab} properties in ${location}!`);
  };

  const handleTabChange = (tab) => {
    setActiveTab(tab);
    if (tab === "sale") {
      setShowPropertyDisplay(true);
    }
  };

  const handleClosePropertyDisplay = () => {
    setShowPropertyDisplay(false);
    setActiveTab("rent");
  };



  return (
    <>
      <section className="hero-section">
        {/* Background Slideshow */}
        <div className="background-slideshow">
          {backgroundImages.map((image, index) => (
            <div
              key={index}
              className={`background-slide ${
                index === currentSlide ? 'active' : 'inactive'
              }`}
              style={{
                backgroundImage: `url(${image})`
              }}
            />
          ))}
          <div className="gradient-overlay"></div>
          <div className="gradient-overlay-bottom"></div>
        </div>

        {/* Animated Background Elements */}
        <div className="animated-element orange" style={{ top: '5rem', left: '2.5rem', width: '8rem', height: '8rem' }}></div>
        <div className="animated-element blue" style={{ bottom: '5rem', right: '2.5rem', width: '12rem', height: '12rem' }}></div>
        <div className="animated-element purple" style={{ top: '50%', left: '10%', width: '6rem', height: '6rem' }}></div>
        
        {/* Slide Indicators */}
        <div className="slide-indicators">
          {backgroundImages.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`slide-indicator ${
                index === currentSlide ? 'active' : 'inactive'
              }`}
            />
          ))}
        </div>

        <div className="hero-content">
          <div className="hero-grid">
            {/* Left Content */}
            <div className="left-content">
              <div className="premium-badge">
                <Star className="star-icon" size={16} />
                <span>Premium Real Estate Platform</span>
              </div>
              
              <h1 className="hero-title">
                Find Your
                <span className="hero-title-gradient">Dream Home</span>
              </h1>
              
              <p className="hero-description">
                Discover exceptional properties that match your lifestyle. From luxury apartments to cozy homes, we turn your real estate dreams into reality.
              </p>

              {/* Stats */}
              <div className="stats-grid">
                {stats.map((stat, index) => (
                  <div key={index} className="stat-item">
                    <div className="stat-icon">
                      <stat.icon size={24} />
                    </div>
                    <div className="stat-value">{stat.value}</div>
                    <div className="stat-label">{stat.label}</div>
                  </div>
                ))}
              </div>

                             {/* CTA Buttons */}
               <div className="cta-buttons">
                 <button className="primary-cta" onClick={() => navigate("/properties")}>
                   <span>Explore Properties</span>
                   <ArrowRight className="arrow-icon" size={20} />
                 </button>
               </div>
            </div>

            {/* Right Content - Enhanced Search Box */}
            <div className="search-container">
              <div className="search-header">
                <h2 className="search-title">Start Your Search</h2>
                <p className="search-subtitle">Find the perfect property in minutes</p>
              </div>

              {/* Enhanced Toggle Buttons */}
              <div className="toggle-container">
                <button
                  className={`toggle-button ${activeTab === "rent" ? "active" : "inactive"}`}
                  onClick={() => handleTabChange("rent")}
                >
                  <Home size={16} />
                  Rent
                </button>
                <button
                  className={`toggle-button ${activeTab === "sale" ? "active" : "inactive"}`}
                  onClick={() => handleTabChange("sale")}
                >
                  <DollarSign size={16} />
                  Buy
                </button>
              </div>

              {/* Enhanced Form Fields */}
              <div className="form-field">
                <label className="form-label">
                  <MapPin size={16} />
                  Location
                </label>
                <select 
                  value={location} 
                  onChange={(e) => setLocation(e.target.value)}
                  className="form-select"
                >
                  <option value="">Select your city</option>
                  <option value="Hyderabad">🏙️ Hyderabad</option>
                  <option value="Bangalore">🌆 Bangalore</option>
                  <option value="Mumbai">🏢 Mumbai</option>
                </select>
              </div>

              <div className="form-field">
                <label className="form-label">
                  <Home size={16} />
                  Property Type
                </label>
                <select 
                  value={propertyType} 
                  onChange={(e) => setPropertyType(e.target.value)}
                  className="form-select"
                >
                  <option value="">Select property type</option>
                  <option value="Residential">🏠 Residential</option>
                  <option value="Commercial">🏢 Commercial</option>
                  <option value="Independent Villas">🏘️ Independent Villas</option>
                  <option value="Gated Community">🏘️ Gated Community</option>
                </select>
              </div>

              <div className="form-field">
                <label className="form-label">
                  <DollarSign size={16} />
                  {activeTab === "rent" ? "Rent Range" : "Price Range"}
                </label>
                <select 
                  value={rentRange} 
                  onChange={(e) => setRentRange(e.target.value)}
                  className="form-select"
                >
                  <option value="">
                    {activeTab === "rent" ? "Select rent range" : "Select price range"}
                  </option>
                  {activeTab === "rent" ? (
                    <>
                      <option value="₹10,000 - ₹20,000">💰 ₹10,000 - ₹20,000</option>
                      <option value="₹20,000 - ₹50,000">💰 ₹20,000 - ₹50,000</option>
                      <option value="₹50,000+">💎 ₹50,000+</option>
                    </>
                  ) : (
                    <>
                      <option value="₹50 Lakhs - ₹1 Crore">💰 ₹50 Lakhs - ₹1 Crore</option>
                      <option value="₹1 Crore - ₹2 Crores">💎 ₹1 Crore - ₹2 Crores</option>
                      <option value="₹2 Crores - ₹5 Crores">👑 ₹2 Crores - ₹5 Crores</option>
                      <option value="₹5 Crores+">🏆 ₹5 Crores+</option>
                    </>
                  )}
                </select>
              </div>

              {/* Enhanced Search Button */}
              <button 
                onClick={handleSearch}
                className="search-button"
              >
                <Search className="search-icon" size={20} />
                <span>Search Properties</span>
                <ArrowRight className="arrow-icon" size={20} />
              </button>

              {/* Quick Links */}
              <div className="quick-links">
                <p className="quick-links-title">Popular Searches:</p>
                <div className="quick-links-container">
                  {["Luxury Apartments", "2BHK Flats", "Villa Rentals", "Commercial Space"].map((tag) => (
                    <button 
                      key={tag}
                      className="quick-link"
                    >
                      {tag}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        

        {/* Property Display Modal */}
        {showPropertyDisplay && (
          <div className="modal-overlay" onClick={handleClosePropertyDisplay}>
            <PropertyDisplay onClose={handleClosePropertyDisplay} />
          </div>
        )}
      </section>

      {/* Footer Section */}
      <footer className="footer">
        <div className="footer-content">
          {/* Main Footer Grid */}
          <div className="footer-grid">
            {/* Company Info */}
            <div className="footer-section">
              <div className="footer-logo">
                <span className="logo-icon">🏠</span>
                <div>
                  <span className="logo-title">Metro</span>
                  <span className="logo-subtitle">Homes</span>
                </div>
              </div>
              <p className="footer-description">
                Your trusted partner in real estate. We help you find the perfect property that matches your dreams and lifestyle. With years of experience and a dedicated team, we ensure your real estate journey is smooth and successful.
              </p>
              <div className="social-links">
                <button className="social-link" aria-label="Follow us on Facebook">
                  <Facebook size={20} />
                </button>
                <button className="social-link" aria-label="Follow us on Twitter">
                  <Twitter size={20} />
                </button>
                <button className="social-link" aria-label="Follow us on Instagram">
                  <Instagram size={20} />
                </button>
                <button className="social-link" aria-label="Follow us on LinkedIn">
                  <Linkedin size={20} />
                </button>
                <button className="social-link" aria-label="Follow us on YouTube">
                  <Youtube size={20} />
                </button>
              </div>
            </div>

            {/* Quick Links */}
            <div className="footer-section">
              <h3 className="footer-title">Quick Links</h3>
              <ul className="footer-links">
                <li><a href="/buy" onClick={() => navigate("/buy")}>Buy Property</a></li>
                <li><a href="/rent" onClick={() => navigate("/rent")}>Rent Property</a></li>
                <li><a href="/sell" onClick={() => navigate("/sell")}>Sell Property</a></li>
                <li><a href="/properties" onClick={() => navigate("/properties")}>Explore Properties</a></li>
                <li><a href="/gallery" onClick={() => navigate("/gallery")}>Gallery</a></li>
              </ul>
            </div>

            {/* Property Types */}
            <div className="footer-section">
              <h3 className="footer-title">Property Types</h3>
              <ul className="footer-links">
                <li><a href="/residential" onClick={() => navigate("/residential")}>Residential</a></li>
                <li><a href="/commercial" onClick={() => navigate("/commercial")}>Commercial</a></li>
                <li><a href="/independent-villas" onClick={() => navigate("/independent-villas")}>Independent Villas</a></li>
                <li><a href="/gated-community" onClick={() => navigate("/gated-community")}>Gated Community</a></li>
                <li><a href="/plots" onClick={() => navigate("/properties")}>Plots & Land</a></li>
                <li><a href="/luxury" onClick={() => navigate("/properties")}>Luxury Properties</a></li>
              </ul>
            </div>

            {/* Contact Info */}
            <div className="footer-section">
              <h3 className="footer-title">Contact Us</h3>
              <div className="contact-info">
                <div className="contact-item">
                  <Phone size={20} className="contact-icon" />
                  <div>
                    <p className="contact-label">Phone</p>
                    <p className="contact-value">+91 98765 43210</p>
                  </div>
                </div>
                <div className="contact-item">
                  <Mail size={20} className="contact-icon" />
                  <div>
                    <p className="contact-label">Email</p>
                    <p className="contact-value">info@metrohomes.com</p>
                  </div>
                </div>
                <div className="contact-item">
                  <MapPinIcon size={20} className="contact-icon" />
                  <div>
                    <p className="contact-label">Address</p>
                    <p className="contact-value">123 Metro Plaza, Banjara Hills, Hyderabad, Telangana 500034</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Newsletter Subscription */}
          <div className="newsletter-section">
            <div className="newsletter-content">
              <div className="newsletter-text">
                <h3>Subscribe to Our Newsletter</h3>
                <p>Get the latest property updates and exclusive offers delivered to your inbox</p>
              </div>
              <div className="newsletter-form">
                <input 
                  type="email" 
                  placeholder="Enter your email address" 
                  className="newsletter-input"
                />
                <button className="newsletter-btn">
                  <ArrowRight size={20} />
                  Subscribe
                </button>
              </div>
            </div>
          </div>

          {/* Footer Bottom */}
          <div className="footer-bottom">
            <div className="footer-bottom-content">
              <p className="copyright">
                © 2024 Metro Homes. All rights reserved. | Privacy Policy | Terms of Service
              </p>
              <div className="footer-bottom-links">
                <a href="/privacy">Privacy Policy</a>
                <a href="/terms">Terms of Service</a>
                <a href="/sitemap">Sitemap</a>
                <a href="/help">Help & Support</a>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}