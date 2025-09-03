import React, { useState } from 'react';
import { ADMIN_EMAILS, getAdminCount, addAdminEmail, removeAdminEmail } from '../config/adminConfig';
import '../styles/Login.css';

const AdminManagement = () => {
  const [newAdminEmail, setNewAdminEmail] = useState('');
  const [message, setMessage] = useState('');
  const [messageType, setMessageType] = useState('');

  const handleAddAdmin = () => {
    if (!newAdminEmail) {
      setMessage('Please enter an email address');
      setMessageType('error');
      return;
    }

    if (addAdminEmail(newAdminEmail)) {
      setMessage(`Admin email "${newAdminEmail}" added successfully!`);
      setMessageType('success');
      setNewAdminEmail('');
    } else {
      setMessage(`Admin email "${newAdminEmail}" already exists or is invalid`);
      setMessageType('error');
    }

    setTimeout(() => {
      setMessage('');
      setMessageType('');
    }, 3000);
  };

  const handleRemoveAdmin = (email) => {
    if (removeAdminEmail(email)) {
      setMessage(`Admin email "${email}" removed successfully!`);
      setMessageType('success');
    } else {
      setMessage(`Failed to remove admin email "${email}"`);
      setMessageType('error');
    }

    setTimeout(() => {
      setMessage('');
      setMessageType('');
    }, 3000);
  };

  return (
    <div className="admin-management">
      <div className="admin-management-card">
        <h2>Admin Management</h2>
        <p>Total Admin Users: {getAdminCount()}</p>

        {message && (
          <div className={`message ${messageType === 'error' ? 'error-message' : 'success-message'}`}>
            {message}
          </div>
        )}

        <div className="admin-list">
          <h3>Current Admin Emails:</h3>
          {ADMIN_EMAILS.map((email, index) => (
            <div key={index} className="admin-email-item">
              <span>{email}</span>
              <button
                onClick={() => handleRemoveAdmin(email)}
                className="remove-admin-btn"
                title="Remove admin"
              >
                ✕
              </button>
            </div>
          ))}
        </div>

        <div className="add-admin-section">
          <h3>Add New Admin:</h3>
          <div className="add-admin-form">
            <input
              type="email"
              value={newAdminEmail}
              onChange={(e) => setNewAdminEmail(e.target.value)}
              placeholder="Enter admin email"
              className="admin-email-input"
            />
            <button onClick={handleAddAdmin} className="add-admin-btn">
              Add Admin
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminManagement;
