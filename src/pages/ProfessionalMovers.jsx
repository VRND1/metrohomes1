import React from 'react';
import '../styles/FinancialServices.css';
import { 
  FaTruck, 
  FaPhone,
  FaEnvelope,
  FaMapMarkerAlt,
  FaArrowRight,
  FaCheckCircle,
  FaBoxes,
  FaTools,
  FaShieldAlt,
  FaClock,
  FaWarehouse
} from 'react-icons/fa';

const ProfessionalMovers = () => {
  // const { t } = useLanguage(); // Unused variable - commented out

  const services = [
    {
      icon: <FaBoxes />,
      title: 'Packing & Unpacking',
      description: 'Professional packing services for all your belongings',
      features: [
        'Expert packing of fragile items',
        'Custom crating for valuables',
        'Labeling and inventory management',
        'Furniture disassembly and assembly',
        'Specialized packing materials'
      ]
    },
    {
      icon: <FaTruck />,
      title: 'Safe Transportation',
      description: 'Secure and insured transportation services',
      features: [
        'GPS-tracked vehicles',
        'Climate-controlled transport',
        'Insurance coverage for all items',
        'Professional drivers',
        'Real-time delivery updates'
      ]
    },
    {
      icon: <FaTools />,
      title: 'Furniture Services',
      description: 'Complete furniture handling and setup',
      features: [
        'Furniture disassembly',
        'Professional reassembly',
        'Custom furniture moving',
        'Antique furniture care',
        'Assembly and installation'
      ]
    },
    {
      icon: <FaClock />,
      title: 'Same-Day Delivery',
      description: 'Quick and efficient same-day moving services',
      features: [
        'Express moving options',
        'Flexible scheduling',
        'Priority handling',
        'Quick turnaround time',
        'Emergency moving services'
      ]
    },
    {
      icon: <FaWarehouse />,
      title: 'Storage Solutions',
      description: 'Secure storage facilities for your belongings',
      features: [
        'Climate-controlled storage',
        'Short and long-term options',
        '24/7 security monitoring',
        'Easy access to stored items',
        'Inventory management system'
      ]
    },
    {
      icon: <FaShieldAlt />,
      title: 'Insurance & Protection',
      description: 'Comprehensive insurance coverage for your move',
      features: [
        'Full value protection',
        'Damage coverage',
        'Loss protection',
        'Liability insurance',
        'Claims assistance'
      ]
    }
  ];

  return (
    <div className="financial-services professional-movers">
      <div className="hero-section">
        <div className="hero-content">
          <h1>Professional Movers</h1>
          <p>Reliable and professional moving services for your new home</p>
        </div>
      </div>

      <div className="services-container">
        <div className="service-details">
          <div className="service-content">
            <div className="service-header">
              <div className="service-icon">
                <FaTruck />
              </div>
              <div className="service-info">
                <h2>Moving Services</h2>
                <p>Complete moving solutions to make your relocation smooth and stress-free</p>
              </div>
            </div>

            <div className="service-features">
              <h3>Our Services</h3>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem', marginTop: '2rem' }}>
                {services.map((service, index) => (
                  <div key={index} style={{
                    background: 'white',
                    padding: '2rem',
                    borderRadius: '15px',
                    boxShadow: '0 4px 15px rgba(0,0,0,0.1)',
                    border: '1px solid #e1e5e9'
                  }}>
                    <div style={{ 
                      fontSize: '3rem', 
                      color: '#ff6b6b', 
                      marginBottom: '1rem',
                      textAlign: 'center'
                    }}>
                      {service.icon}
                    </div>
                    <h4 style={{ 
                      fontSize: '1.5rem', 
                      color: '#27ae60', 
                      marginBottom: '1rem',
                      textAlign: 'center'
                    }}>
                      {service.title}
                    </h4>
                    <p style={{ 
                      color: '#2ecc71', 
                      marginBottom: '1.5rem',
                      textAlign: 'center'
                    }}>
                      {service.description}
                    </p>
                    <ul style={{ listStyle: 'none', padding: 0 }}>
                      {service.features.map((feature, idx) => (
                        <li key={idx} style={{
                          display: 'flex',
                          alignItems: 'center',
                          padding: '0.5rem 0',
                          color: '#2ecc71'
                        }}>
                          <FaCheckCircle style={{ 
                            color: '#28a745', 
                            marginRight: '0.5rem',
                            flexShrink: 0
                          }} />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            <div className="service-contact">
              <h3>Contact Information</h3>
              <div className="contact-cards">
                <div className="contact-card">
                  <FaPhone className="contact-icon" />
                  <div>
                    <h4>Phone</h4>
                    <p>+91 98765 43212</p>
                  </div>
                </div>
                <div className="contact-card">
                  <FaEnvelope className="contact-icon" />
                  <div>
                    <h4>Email</h4>
                    <p>movers@metrohomes.com</p>
                  </div>
                </div>
                <div className="contact-card">
                  <FaMapMarkerAlt className="contact-icon" />
                  <div>
                    <h4>Address</h4>
                    <p>Metro Homes Moving Services, Mumbai</p>
                  </div>
                </div>
              </div>
              <button className="contact-btn">
                Get Started <FaArrowRight />
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="why-choose-us">
        <h2>Why Choose Metro Homes Moving Services?</h2>
        <div className="benefits-grid">
          <div className="benefit-card">
            <div className="benefit-icon">🚚</div>
            <h3>Professional Team</h3>
            <p>Experienced and trained moving professionals</p>
          </div>
          <div className="benefit-card">
            <div className="benefit-icon">🛡️</div>
            <h3>Fully Insured</h3>
            <p>Complete insurance coverage for your belongings</p>
          </div>
          <div className="benefit-card">
            <div className="benefit-icon">⚡</div>
            <h3>Quick Service</h3>
            <p>Fast and efficient moving solutions</p>
          </div>
          <div className="benefit-card">
            <div className="benefit-icon">💰</div>
            <h3>Best Rates</h3>
            <p>Competitive pricing with no hidden costs</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfessionalMovers;
