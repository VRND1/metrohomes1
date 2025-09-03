import React, { useState } from 'react';
import '../styles/FinancialServices.css';
import { 
  FaHome, 
  FaCalculator, 
  FaShoppingCart,
  FaPhone,
  FaEnvelope,
  FaMapMarkerAlt,
  FaArrowRight,
  FaCheckCircle
} from 'react-icons/fa';

const FinancialServices = () => {
  // const { t } = useLanguage(); // Unused variable - commented out
  const [activeTab, setActiveTab] = useState('homeLoans');

  const services = [
    {
      id: 'homeLoans',
      icon: <FaHome />,
      title: 'Home Loans',
      description: 'Get the best home loan rates and flexible repayment options',
      features: [
        'Low interest rates starting from 8.5%',
        'Flexible repayment tenure up to 30 years',
        'Quick approval process',
        'No prepayment charges',
        'Special rates for first-time buyers'
      ],
      contactInfo: {
        phone: '+91 98765 43210',
        email: 'homeloans@metrohomes.com',
        address: 'Metro Homes Financial Center, Mumbai'
      }
    },
    {
      id: 'loanAgainstProperty',
      icon: <FaHome />,
      title: 'Loan Against Property',
      description: 'Unlock the value of your property with competitive loan rates',
      features: [
        'High loan amount up to 70% of property value',
        'Competitive interest rates from 9.5%',
        'Flexible repayment options',
        'Quick disbursement within 7-10 days',
        'Minimal documentation required'
      ],
      contactInfo: {
        phone: '+91 98765 43215',
        email: 'lap@metrohomes.com',
        address: 'Metro Homes LAP Center, Mumbai'
      }
    },
    {
      id: 'personalLoan',
      icon: <FaCalculator />,
      title: 'Personal Loan',
      description: 'Quick personal loans for all your financial needs',
      features: [
        'Instant approval and disbursement',
        'Interest rates from 10.5% onwards',
        'No collateral required',
        'Flexible tenure up to 5 years',
        'Minimal documentation process'
      ],
      contactInfo: {
        phone: '+91 98765 43216',
        email: 'personalloan@metrohomes.com',
        address: 'Metro Homes Personal Loan Center, Mumbai'
      }
    },
    {
      id: 'consumerDurableLoan',
      icon: <FaShoppingCart />,
      title: 'Consumer Durable Loan',
      description: 'Finance your home appliances and electronics',
      features: [
        'Zero processing fees',
        'Interest rates from 12% onwards',
        'Quick approval within 24 hours',
        'No prepayment charges',
        'Wide range of products covered'
      ],
      contactInfo: {
        phone: '+91 98765 43217',
        email: 'consumerloan@metrohomes.com',
        address: 'Metro Homes Consumer Loan Center, Mumbai'
      }
    }
  ];

  const activeService = services.find(service => service.id === activeTab);

  return (
    <div className="financial-services">
      <div className="hero-section">
        <div className="hero-content">
          <h1>Financial Services</h1>
          <p>Complete financial solutions to make your home buying journey smooth and hassle-free</p>
        </div>
      </div>

      <div className="services-container">
        <div className="services-tabs">
          {services.map((service) => (
            <button
              key={service.id}
              className={`service-tab ${activeTab === service.id ? 'active' : ''}`}
              onClick={() => setActiveTab(service.id)}
            >
              <span className="tab-icon">{service.icon}</span>
              <span className="tab-title">{service.title}</span>
            </button>
          ))}
        </div>

        <div className="service-details">
          {activeService && (
            <div className="service-content">
              <div className="service-header">
                <div className="service-icon">{activeService.icon}</div>
                <div className="service-info">
                  <h2>{activeService.title}</h2>
                  <p>{activeService.description}</p>
                </div>
              </div>

              <div className="service-features">
                <h3>Key Features</h3>
                <ul>
                  {activeService.features.map((feature, index) => (
                    <li key={index}>
                      <FaCheckCircle className="check-icon" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="service-contact">
                <h3>Contact Information</h3>
                <div className="contact-cards">
                  <div className="contact-card">
                    <FaPhone className="contact-icon" />
                    <div>
                      <h4>Phone</h4>
                      <p>{activeService.contactInfo.phone}</p>
                    </div>
                  </div>
                  <div className="contact-card">
                    <FaEnvelope className="contact-icon" />
                    <div>
                      <h4>Email</h4>
                      <p>{activeService.contactInfo.email}</p>
                    </div>
                  </div>
                  <div className="contact-card">
                    <FaMapMarkerAlt className="contact-icon" />
                    <div>
                      <h4>Address</h4>
                      <p>{activeService.contactInfo.address}</p>
                    </div>
                  </div>
                </div>
                <button className="contact-btn">
                  Get Started <FaArrowRight />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="why-choose-us">
        <h2>Why Choose Metro Homes Financial Services?</h2>
        <div className="benefits-grid">
          <div className="benefit-card">
            <div className="benefit-icon">🏆</div>
            <h3>Trusted Partner</h3>
            <p>Over 10,000+ satisfied customers across India</p>
          </div>
          <div className="benefit-card">
            <div className="benefit-icon">⚡</div>
            <h3>Quick Processing</h3>
            <p>Fast approval and processing for all services</p>
          </div>
          <div className="benefit-card">
            <div className="benefit-icon">💰</div>
            <h3>Best Rates</h3>
            <p>Competitive rates and transparent pricing</p>
          </div>
          <div className="benefit-card">
            <div className="benefit-icon">🛡️</div>
            <h3>Secure & Safe</h3>
            <p>Your data and transactions are completely secure</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FinancialServices;
