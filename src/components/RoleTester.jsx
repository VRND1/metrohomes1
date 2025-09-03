import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { FaUserShield, FaShoppingCart, FaStore, FaChevronDown } from 'react-icons/fa';

const RoleTester = () => {
  const { userRole, setUserRoleManually, currentUser } = useAuth();
  const [isOpen, setIsOpen] = useState(false);

  const setRole = (role) => {
    setUserRoleManually(role);
    setIsOpen(false);
  };

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  if (!currentUser) {
    return null; // Don't show anything if not logged in
  }

  const getRoleIcon = (role) => {
    switch (role) {
      case 'admin': return <FaUserShield />;
      case 'buyer': return <FaShoppingCart />;
      case 'seller': return <FaStore />;
      default: return <FaUserShield />;
    }
  };

  const getRoleColor = (role) => {
    switch (role) {
      case 'admin': return '#e74c3c';
      case 'buyer': return '#3498db';
      case 'seller': return '#f39c12';
      default: return '#95a5a6';
    }
  };

  const getRoleName = (role) => {
    switch (role) {
      case 'admin': return 'Admin';
      case 'buyer': return 'Buyer';
      case 'seller': return 'Seller';
      default: return 'None';
    }
  };

  return (
    <div style={{ 
      position: 'relative',
      display: 'inline-block'
    }}>
      {/* Role Button - styled to match navbar */}
      <button
        onClick={toggleMenu}
        style={{
          background: 'transparent',
          border: 'none',
          color: '#333',
          padding: '12px 16px',
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          fontSize: '14px',
          fontWeight: '600',
          transition: 'all 0.3s ease',
          borderRadius: '8px',
          fontFamily: 'inherit'
        }}
        onMouseEnter={(e) => {
          e.target.style.background = '#f8f9fa';
        }}
        onMouseLeave={(e) => {
          e.target.style.background = 'transparent';
        }}
      >
        {getRoleIcon(userRole)}
        <span>Role</span>
        <FaChevronDown style={{ 
          transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
          transition: 'transform 0.3s ease',
          fontSize: '12px'
        }} />
      </button>

      {/* Dropdown Menu */}
      {isOpen && (
        <div style={{
          position: 'absolute',
          top: '100%',
          right: '0',
          marginTop: '8px',
          background: 'white',
          borderRadius: '12px',
          boxShadow: '0 10px 30px rgba(0,0,0,0.15)',
          padding: '16px',
          minWidth: '250px',
          border: '1px solid #e1e5e9',
          zIndex: 1000,
          animation: 'slideDown 0.3s ease'
        }}>
          {/* Current Role Display */}
          <div style={{
            padding: '12px 16px',
            background: 'linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%)',
            borderRadius: '8px',
            marginBottom: '12px',
            border: '1px solid #e1e5e9'
          }}>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              marginBottom: '4px'
            }}>
              {getRoleIcon(userRole)}
              <span style={{ fontWeight: '600', color: '#333', fontSize: '13px' }}>Current Role:</span>
            </div>
            <div style={{
              color: getRoleColor(userRole),
              fontWeight: '700',
              fontSize: '14px',
              marginLeft: '20px'
            }}>
              {getRoleName(userRole)}
            </div>
          </div>

          {/* Role Selection Buttons */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
            <button
              onClick={() => setRole('admin')}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                background: userRole === 'admin' ? '#e74c3c' : '#fff',
                color: userRole === 'admin' ? 'white' : '#e74c3c',
                border: `1px solid #e74c3c`,
                padding: '10px 12px',
                borderRadius: '8px',
                cursor: 'pointer',
                fontSize: '13px',
                fontWeight: '600',
                transition: 'all 0.3s ease',
                width: '100%',
                textAlign: 'left'
              }}
              onMouseEnter={(e) => {
                if (userRole !== 'admin') {
                  e.target.style.background = '#e74c3c';
                  e.target.style.color = 'white';
                }
              }}
              onMouseLeave={(e) => {
                if (userRole !== 'admin') {
                  e.target.style.background = '#fff';
                  e.target.style.color = '#e74c3c';
                }
              }}
            >
              <FaUserShield style={{ fontSize: '14px' }} />
              <span>Admin</span>
              {userRole === 'admin' && <span style={{ marginLeft: 'auto' }}>✓</span>}
            </button>

            <button
              onClick={() => setRole('buyer')}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                background: userRole === 'buyer' ? '#3498db' : '#fff',
                color: userRole === 'buyer' ? 'white' : '#3498db',
                border: `1px solid #3498db`,
                padding: '10px 12px',
                borderRadius: '8px',
                cursor: 'pointer',
                fontSize: '13px',
                fontWeight: '600',
                transition: 'all 0.3s ease',
                width: '100%',
                textAlign: 'left'
              }}
              onMouseEnter={(e) => {
                if (userRole !== 'buyer') {
                  e.target.style.background = '#3498db';
                  e.target.style.color = 'white';
                }
              }}
              onMouseLeave={(e) => {
                if (userRole !== 'buyer') {
                  e.target.style.background = '#fff';
                  e.target.style.color = '#3498db';
                }
              }}
            >
              <FaShoppingCart style={{ fontSize: '14px' }} />
              <span>Buyer</span>
              {userRole === 'buyer' && <span style={{ marginLeft: 'auto' }}>✓</span>}
            </button>

            <button
              onClick={() => setRole('seller')}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                background: userRole === 'seller' ? '#f39c12' : '#fff',
                color: userRole === 'seller' ? 'white' : '#f39c12',
                border: `1px solid #f39c12`,
                padding: '10px 12px',
                borderRadius: '8px',
                cursor: 'pointer',
                fontSize: '13px',
                fontWeight: '600',
                transition: 'all 0.3s ease',
                width: '100%',
                textAlign: 'left'
              }}
              onMouseEnter={(e) => {
                if (userRole !== 'seller') {
                  e.target.style.background = '#f39c12';
                  e.target.style.color = 'white';
                }
              }}
              onMouseLeave={(e) => {
                if (userRole !== 'seller') {
                  e.target.style.background = '#fff';
                  e.target.style.color = '#f39c12';
                }
              }}
            >
              <FaStore style={{ fontSize: '14px' }} />
              <span>Seller</span>
              {userRole === 'seller' && <span style={{ marginLeft: 'auto' }}>✓</span>}
            </button>
          </div>
        </div>
      )}

      {/* Backdrop to close menu when clicking outside */}
      {isOpen && (
        <div
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            zIndex: 999
          }}
          onClick={() => setIsOpen(false)}
        />
      )}

      <style>
        {`
          @keyframes slideDown {
            from {
              opacity: 0;
              transform: translateY(-10px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }
        `}
      </style>
    </div>
  );
};

export default RoleTester;
