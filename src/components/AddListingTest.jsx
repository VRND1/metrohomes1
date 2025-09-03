import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import AddListing from './AddListing';

const AddListingTest = () => {
  const { currentUser, userRole } = useAuth();
  const [showAddListing, setShowAddListing] = useState(false);

  const handleClose = () => {
    setShowAddListing(false);
  };

  const handleSuccess = (newProperty) => {
    console.log('Property created successfully:', newProperty);
    setShowAddListing(false);
    alert('Test: Property created successfully!');
  };

  return (
    <div style={{ padding: '20px', maxWidth: '600px', margin: '0 auto' }}>
      <h2>Add Listing Test Component</h2>
      
      <div style={{ marginBottom: '20px' }}>
        <h3>Current User Status:</h3>
        <p><strong>Authenticated:</strong> {currentUser ? 'Yes' : 'No'}</p>
        <p><strong>User Role:</strong> {userRole || 'None'}</p>
        <p><strong>Can Add Listing:</strong> {currentUser && (userRole === 'seller' || userRole === 'admin') ? 'Yes' : 'No'}</p>
      </div>

      {currentUser && (userRole === 'seller' || userRole === 'admin') ? (
        <div>
          <button 
            onClick={() => setShowAddListing(true)}
            style={{
              padding: '12px 24px',
              backgroundColor: '#10b981',
              color: 'white',
              border: 'none',
              borderRadius: '8px',
              cursor: 'pointer',
              fontSize: '16px',
              fontWeight: 'bold'
            }}
          >
            Test Add Listing Modal
          </button>
          
          {showAddListing && (
            <AddListing
              onClose={handleClose}
              onSuccess={handleSuccess}
            />
          )}
        </div>
      ) : (
        <div style={{ 
          padding: '20px', 
          backgroundColor: '#fef3c7', 
          border: '1px solid #f59e0b',
          borderRadius: '8px',
          color: '#92400e'
        }}>
          <h4>Access Restricted</h4>
          <p>You need to be logged in as a seller or admin to test the add listing functionality.</p>
          <p>Current status: {currentUser ? `Logged in as ${userRole}` : 'Not logged in'}</p>
        </div>
      )}
    </div>
  );
};

export default AddListingTest;
