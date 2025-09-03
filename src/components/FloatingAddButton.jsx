import React, { useState } from 'react';
// import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import { FaPlus, FaTimes, FaHome, FaUpload } from 'react-icons/fa';
import AddListing from './AddListing';
import '../styles/FloatingAddButton.css';

const FloatingAddButton = () => {
  // const { currentUser, userRole } = useAuth();
  const navigate = useNavigate();
  const [isExpanded, setIsExpanded] = useState(false);
  const [showAddListing, setShowAddListing] = useState(false);

  // Always show for testing - remove role restriction
  // if (!currentUser || (userRole !== 'seller' && userRole !== 'admin')) {
  //   return null;
  // }

  const handleAddListing = () => {
    setShowAddListing(true);
    setIsExpanded(false);
  };

  const handleNavigateToAdd = () => {
    navigate('/add-listing');
    setIsExpanded(false);
  };

  const handleCloseAddListing = () => {
    setShowAddListing(false);
  };

  const handleSuccess = (newProperty) => {
    setShowAddListing(false);
    // Show success message
    alert('Property created successfully!');
    // Optionally refresh the current page or navigate
    window.location.reload();
  };

  return (
    <>
      <div className={`floating-add-button ${isExpanded ? 'expanded' : ''}`}>
        {/* Main FAB */}
        <button
          className="fab-main"
          onClick={() => setIsExpanded(!isExpanded)}
          aria-label="Add listing options"
        >
          {isExpanded ? <FaTimes /> : <FaPlus />}
        </button>

        {/* Expanded options */}
        {isExpanded && (
          <div className="fab-options">
            <button
              className="fab-option"
              onClick={handleAddListing}
              title="Quick Add Listing"
            >
              <FaUpload />
              <span>Quick Add</span>
            </button>
            <button
              className="fab-option"
              onClick={handleNavigateToAdd}
              title="Full Add Listing Page"
            >
              <FaHome />
              <span>Full Page</span>
            </button>
          </div>
        )}
      </div>

      {/* Add Listing Modal */}
      {showAddListing && (
        <AddListing
          onClose={handleCloseAddListing}
          onSuccess={handleSuccess}
        />
      )}
    </>
  );
};

export default FloatingAddButton;
