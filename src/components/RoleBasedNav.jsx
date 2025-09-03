import React from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import { FaUser, FaSignOutAlt, FaCog } from 'react-icons/fa';

const RoleBasedNav = () => {
  const { currentUser, userRole, signout } = useAuth();
  const navigate = useNavigate();

  const handleSignOut = async () => {
    try {
      await signout();
      navigate('/');
    } catch (error) {
      console.error('Sign out error:', error);
    }
  };

  const getDashboardLink = () => {
    switch (userRole) {
      case 'admin':
        return '/admin-dashboard';
      case 'seller':
        return '/seller-dashboard';
      case 'buyer':
        return '/buyer-dashboard';
      default:
        return '/';
    }
  };

  const getDashboardName = () => {
    switch (userRole) {
      case 'admin':
        return 'Admin Dashboard';
      case 'seller':
        return 'Seller Dashboard';
      case 'buyer':
        return 'Buyer Dashboard';
      default:
        return 'Dashboard';
    }
  };

  if (!currentUser) {
    return null;
  }

  return (
    <div className="role-based-nav">
      <div className="user-info">
        <FaUser className="user-icon" />
        <span className="user-name">{currentUser.displayName || currentUser.email}</span>
        <span className={`role-badge ${userRole}`}>{userRole}</span>
      </div>
      
      <div className="nav-actions">
        <button 
          className="dashboard-btn"
          onClick={() => navigate(getDashboardLink())}
        >
          {getDashboardName()}
        </button>
        
        <button className="settings-btn">
          <FaCog />
          Settings
        </button>
        
        <button className="signout-btn" onClick={handleSignOut}>
          <FaSignOutAlt />
          Sign Out
        </button>
      </div>
    </div>
  );
};

export default RoleBasedNav;
