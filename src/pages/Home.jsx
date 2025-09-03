import React from "react";
import "./Home.css";


const HomePage = () => {
  return (
    <div className="page-container">
      <div className="content-wrapper">
        <h1>Welcome to Metro Homes</h1>
        <p>Your dream home is just a click away.</p>
        <div className="features">
          <div className="feature-item">
            <span className="feature-icon">🏠</span>
            <span>Premium Properties</span>
          </div>
          <div className="feature-item">
            <span className="feature-icon">💰</span>
            <span>Best Deals</span>
          </div>
          <div className="feature-item">
            <span className="feature-icon">👥</span>
            <span>Expert Support</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomePage;
