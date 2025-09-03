import React, { useState } from 'react';
import AddListing from './AddListing';
import { FaPlus, FaUpload, FaCheck } from 'react-icons/fa';

const AddListingDemo = () => {
  const [showAddListing, setShowAddListing] = useState(false);

  const handleAddListing = (buttonType) => {
    setShowAddListing(true);
  };

  const handleClose = () => {
    setShowAddListing(false);
  };

  const handleSuccess = (newProperty) => {
    console.log('Property created successfully:', newProperty);
    setShowAddListing(false);
    alert('🎉 Property created successfully! Check console for details.');
  };

  return (
    <div style={{ 
      padding: '40px', 
      maxWidth: '1200px', 
      margin: '0 auto',
      fontFamily: 'Arial, sans-serif'
    }}>
      <div style={{ textAlign: 'center', marginBottom: '40px' }}>
        <h1 style={{ color: '#2c3e50', marginBottom: '10px' }}>🏠 Add Listing Demo</h1>
        <p style={{ color: '#7f8c8d', fontSize: '18px' }}>
          Test all add listing buttons and functionality
        </p>
      </div>

      {/* Demo Buttons Section */}
      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
        gap: '20px',
        marginBottom: '40px'
      }}>
        
        {/* Navbar Style Button */}
        <div style={{
          padding: '20px',
          border: '2px solid #e9ecef',
          borderRadius: '12px',
          textAlign: 'center',
          backgroundColor: '#f8f9fa'
        }}>
          <h3 style={{ color: '#2c3e50', marginBottom: '15px' }}>Navbar Button</h3>
          <button 
            className="add-listing-enhanced"
            onClick={() => handleAddListing('navbar')}
            style={{
              padding: '12px 24px',
              backgroundColor: '#10b981',
              color: 'white',
              border: 'none',
              borderRadius: '8px',
              cursor: 'pointer',
              fontSize: '14px',
              fontWeight: 'bold',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              margin: '0 auto'
            }}
          >
            <FaPlus />
            Add Listing
          </button>
        </div>

        {/* Floating Action Button */}
        <div style={{
          padding: '20px',
          border: '2px solid #e9ecef',
          borderRadius: '12px',
          textAlign: 'center',
          backgroundColor: '#f8f9fa'
        }}>
          <h3 style={{ color: '#2c3e50', marginBottom: '15px' }}>Floating Action Button</h3>
          <button 
            onClick={() => handleAddListing('fab')}
            style={{
              width: '60px',
              height: '60px',
              borderRadius: '50%',
              background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
              border: 'none',
              color: 'white',
              fontSize: '24px',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto',
              boxShadow: '0 8px 25px rgba(16, 185, 129, 0.4)'
            }}
          >
            <FaPlus />
          </button>
        </div>

        {/* Property Page Button */}
        <div style={{
          padding: '20px',
          border: '2px solid #e9ecef',
          borderRadius: '12px',
          textAlign: 'center',
          backgroundColor: '#f8f9fa'
        }}>
          <h3 style={{ color: '#2c3e50', marginBottom: '15px' }}>Property Page Button</h3>
          <button 
            onClick={() => handleAddListing('property')}
            style={{
              padding: '12px 20px',
              background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
              color: 'white',
              border: 'none',
              borderRadius: '12px',
              fontSize: '14px',
              fontWeight: 'bold',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              margin: '0 auto'
            }}
          >
            <FaPlus />
            <span>Add Listing</span>
          </button>
        </div>

        {/* Direct Modal Button */}
        <div style={{
          padding: '20px',
          border: '2px solid #e9ecef',
          borderRadius: '12px',
          textAlign: 'center',
          backgroundColor: '#f8f9fa'
        }}>
          <h3 style={{ color: '#2c3e50', marginBottom: '15px' }}>Direct Modal</h3>
          <button 
            onClick={() => handleAddListing('direct')}
            style={{
              padding: '15px 30px',
              backgroundColor: '#3b82f6',
              color: 'white',
              border: 'none',
              borderRadius: '8px',
              fontSize: '16px',
              fontWeight: 'bold',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              margin: '0 auto'
            }}
          >
            <FaUpload />
            Open Add Listing Form
          </button>
        </div>
      </div>

      {/* Status Section */}
      <div style={{
        padding: '20px',
        backgroundColor: '#e8f5e8',
        border: '1px solid #4ade80',
        borderRadius: '8px',
        marginBottom: '30px'
      }}>
        <h3 style={{ color: '#166534', marginBottom: '10px', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <FaCheck /> Status
        </h3>
        <p style={{ color: '#166534', margin: 0 }}>
          <strong>Authentication:</strong> Disabled for testing | 
          <strong> Role Check:</strong> Disabled for testing | 
          <strong> Form Validation:</strong> Active | 
          <strong> Image Upload:</strong> Active
        </p>
      </div>

      {/* Instructions */}
      <div style={{
        padding: '20px',
        backgroundColor: '#fef3c7',
        border: '1px solid #f59e0b',
        borderRadius: '8px',
        marginBottom: '30px'
      }}>
        <h3 style={{ color: '#92400e', marginBottom: '10px' }}>📋 Instructions</h3>
        <ol style={{ color: '#92400e', margin: 0, paddingLeft: '20px' }}>
          <li>Click any of the buttons above to test the add listing functionality</li>
          <li>The form will open as a modal overlay</li>
          <li>Fill out the form with test data</li>
          <li>Upload some test images (optional)</li>
          <li>Submit the form to see the success message</li>
          <li>Check the browser console for detailed logs</li>
        </ol>
      </div>

      {/* Features List */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
        gap: '15px',
        marginBottom: '30px'
      }}>
        <div style={{ padding: '15px', backgroundColor: '#f0f9ff', borderRadius: '8px', border: '1px solid #0ea5e9' }}>
          <h4 style={{ color: '#0c4a6e', margin: '0 0 8px 0' }}>✅ Form Features</h4>
          <ul style={{ color: '#0c4a6e', margin: 0, paddingLeft: '20px', fontSize: '14px' }}>
            <li>Property details</li>
            <li>Location selection</li>
            <li>Image upload</li>
            <li>Form validation</li>
          </ul>
        </div>
        
        <div style={{ padding: '15px', backgroundColor: '#f0fdf4', borderRadius: '8px', border: '1px solid #22c55e' }}>
          <h4 style={{ color: '#166534', margin: '0 0 8px 0' }}>✅ UI Features</h4>
          <ul style={{ color: '#166534', margin: 0, paddingLeft: '20px', fontSize: '14px' }}>
            <li>Responsive design</li>
            <li>Loading states</li>
            <li>Success feedback</li>
            <li>Error handling</li>
          </ul>
        </div>
        
        <div style={{ padding: '15px', backgroundColor: '#fef3c7', borderRadius: '8px', border: '1px solid #f59e0b' }}>
          <h4 style={{ color: '#92400e', margin: '0 0 8px 0' }}>✅ Access Points</h4>
          <ul style={{ color: '#92400e', margin: 0, paddingLeft: '20px', fontSize: '14px' }}>
            <li>Navbar button</li>
            <li>Floating action button</li>
            <li>Property page button</li>
            <li>Direct modal access</li>
          </ul>
        </div>
      </div>

      {/* Add Listing Modal */}
      {showAddListing && (
        <AddListing
          onClose={handleClose}
          onSuccess={handleSuccess}
        />
      )}
    </div>
  );
};

export default AddListingDemo;
