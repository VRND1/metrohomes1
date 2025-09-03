import React from 'react';
import '../styles/FinancialServices.css';
import { 
  FaLightbulb, 
  FaPhone,
  FaEnvelope,
  FaMapMarkerAlt,
  FaArrowRight,
  FaCheckCircle,
  FaTools,
  FaClock,
  FaShieldAlt,
  FaHeadset
} from 'react-icons/fa';

const ElectricityPackages = () => {
  // const { t } = useLanguage(); // Unused variable - commented out

  const services = [
    {
      icon: <FaLightbulb />,
      title: 'New Connection Setup',
      description: 'Complete assistance for new electricity connections',
      features: [
        'Application form assistance',
        'Document verification support',
        'Load calculation guidance',
        'Connection fee payment help',
        'Inspection coordination'
      ]
    },
    {
      icon: <FaTools />,
      title: 'Load Enhancement',
      description: 'Upgrade your electricity load capacity',
      features: [
        'Load assessment and planning',
        'Technical feasibility study',
        'Upgrade application processing',
        'Infrastructure evaluation',
        'Cost estimation and optimization'
      ]
    },
    {
      icon: <FaClock />,
      title: 'Meter Installation',
      description: 'Professional meter installation and maintenance',
      features: [
        'Smart meter installation',
        'Regular maintenance services',
        'Meter reading assistance',
        'Fault detection and repair',
        'Upgrade to digital meters'
      ]
    },
    {
      icon: <FaShieldAlt />,
      title: 'Bill Payment Assistance',
      description: 'Convenient bill payment and management',
      features: [
        'Online payment setup',
        'Auto-payment configuration',
        'Bill dispute resolution',
        'Payment history tracking',
        'Due date reminders'
      ]
    },
    {
      icon: <FaHeadset />,
      title: '24/7 Emergency Support',
      description: 'Round-the-clock emergency assistance',
      features: [
        'Power outage reporting',
        'Emergency repair services',
        'Safety hazard reporting',
        'Quick response team',
        'Emergency contact coordination'
      ]
    }
  ];

  return (
    <div className="financial-services electricity-packages">
      <div className="hero-section">
        <div className="hero-content">
          <h1>Electricity Packages</h1>
          <p>Comprehensive electricity solutions for your new home</p>
        </div>
      </div>

      <div className="services-container">
        <div className="service-details">
          <div className="service-content">
            <div className="service-header">
              <div className="service-icon">
                <FaLightbulb />
              </div>
              <div className="service-info">
                <h2>Electricity Solutions</h2>
                <p>Complete electricity services to power your dream home</p>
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
                    <p>+91 98765 43211</p>
                  </div>
                </div>
                <div className="contact-card">
                  <FaEnvelope className="contact-icon" />
                  <div>
                    <h4>Email</h4>
                    <p>electricity@metrohomes.com</p>
                  </div>
                </div>
                <div className="contact-card">
                  <FaMapMarkerAlt className="contact-icon" />
                  <div>
                    <h4>Address</h4>
                    <p>Metro Homes Utility Services, Mumbai</p>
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
        <h2>Why Choose Metro Homes Electricity Services?</h2>
        <div className="benefits-grid">
          <div className="benefit-card">
            <div className="benefit-icon">⚡</div>
            <h3>Quick Setup</h3>
            <p>Fast connection setup within 48 hours</p>
          </div>
          <div className="benefit-card">
            <div className="benefit-icon">🛠️</div>
            <h3>Expert Support</h3>
            <p>Professional technicians and support team</p>
          </div>
          <div className="benefit-card">
            <div className="benefit-icon">💰</div>
            <h3>Best Rates</h3>
            <p>Competitive pricing and transparent costs</p>
          </div>
          <div className="benefit-card">
            <div className="benefit-icon">🛡️</div>
            <h3>24/7 Support</h3>
            <p>Round-the-clock emergency assistance</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ElectricityPackages;
