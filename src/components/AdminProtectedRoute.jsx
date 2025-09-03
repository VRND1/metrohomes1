import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { isAdminEmail } from '../config/adminConfig';
import '../styles/Login.css';

const AdminProtectedRoute = ({ children }) => {
  const { currentUser } = useAuth();
  const navigate = useNavigate();
  const [showAdminPopup, setShowAdminPopup] = useState(false);

  useEffect(() => {
    // Check if user is logged in and is admin
    if (currentUser) {
      if (!isAdminEmail(currentUser.email)) {
        // Show admin access popup
        setShowAdminPopup(true);
        setTimeout(() => {
          setShowAdminPopup(false);
          navigate('/'); // Redirect to home after showing popup
        }, 5000); // Hide after 5 seconds
      }
    } else {
      // If not logged in, redirect to login
      navigate('/login');
    }
  }, [currentUser, navigate]);

  // If user is not admin, show popup and don't render children
  if (currentUser && !isAdminEmail(currentUser.email)) {
    return (
      <>
        {showAdminPopup && (
          <div className="admin-popup">
            <div className="admin-popup-content">
              <h3>⚠️ Access Denied</h3>
              <p>You are not authorized to access admin features. Only admin users can access the admin dashboard.</p>
              <button 
                onClick={() => {
                  setShowAdminPopup(false);
                  navigate('/');
                }}
                className="admin-popup-close"
              >
                Close
              </button>
            </div>
          </div>
        )}
      </>
    );
  }

  // If user is admin, render the protected content
  if (currentUser && isAdminEmail(currentUser.email)) {
    return children;
  }

  // If not logged in, show nothing (will redirect to login)
  return null;
};

export default AdminProtectedRoute;
