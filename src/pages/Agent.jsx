import React from "react";
import "./Agent.css";
import agentsImg from "../assets/agent.jpg";

const AgentsPage = () => {
  return (
    <div className="full-page-container">
      <div className="image-overlay">
        <img src={agentsImg} alt="Our Agents" className="full-page-image" />
        <div className="text-overlay">
          <h1 className="agents-title">This is our agents</h1>
          <p className="agents-subtitle">Professional real estate experts dedicated to finding your perfect home</p>
        </div>
      </div>
    </div>
  );
};

export default AgentsPage;
