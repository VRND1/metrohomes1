import React, { useState } from 'react';
import { FaHome, FaUser, FaCrown } from 'react-icons/fa';

const RoleSelection = ({ selectedRole, onRoleSelect }) => {
  const roles = [
    {
      id: 'buyer',
      title: 'Buyer',
      description: 'I want to buy or rent properties',
      icon: <FaHome />,
      features: [
        'Browse and search properties',
        'Save favorite properties',
        'Contact sellers directly',
        'Get property recommendations'
      ]
    },
    {
      id: 'seller',
      title: 'Seller',
      description: 'I want to list and sell properties',
      icon: <FaUser />,
      features: [
        'List unlimited properties',
        'Manage property listings',
        'Receive buyer inquiries',
        'Track property views and interest'
      ]
    },
    {
      id: 'admin',
      title: 'Admin',
      description: 'I need administrative access',
      icon: <FaCrown />,
      features: [
        'Manage all users and properties',
        'Approve/reject property listings',
        'View system analytics',
        'Moderate content and users'
      ]
    }
  ];

  return (
    <div className="role-selection">
      <h3>Select Your Role</h3>
      <p>Choose the role that best describes how you'll use Metro Homes</p>
      
      <div className="role-options">
        {roles.map((role) => (
          <div
            key={role.id}
            className={`role-option ${selectedRole === role.id ? 'selected' : ''}`}
            onClick={() => onRoleSelect(role.id)}
          >
            <div className="role-header">
              <div className="role-icon">
                {role.icon}
              </div>
              <div className="role-info">
                <h4>{role.title}</h4>
                <p>{role.description}</p>
              </div>
              <div className="role-radio">
                <input
                  type="radio"
                  name="role"
                  value={role.id}
                  checked={selectedRole === role.id}
                  onChange={() => onRoleSelect(role.id)}
                />
              </div>
            </div>
            
            <div className="role-features">
              <ul>
                {role.features.map((feature, index) => (
                  <li key={index}>{feature}</li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
      
      {selectedRole && (
        <div className="role-selection-summary">
          <p>
            <strong>Selected Role:</strong> {roles.find(r => r.id === selectedRole)?.title}
          </p>
        </div>
      )}
    </div>
  );
};

export default RoleSelection;
