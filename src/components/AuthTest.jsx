import React from 'react';
import { useAuth } from '../contexts/AuthContext';

const AuthTest = () => {
  const { currentUser, userRole, signout } = useAuth();

  return (
    <div style={{ 
      padding: '20px', 
      backgroundColor: '#f8f9fa', 
      borderRadius: '8px', 
      margin: '20px',
      border: '1px solid #dee2e6'
    }}>
      <h3>Authentication Status</h3>
      {currentUser ? (
        <div>
          <p><strong>Status:</strong> <span style={{ color: 'green' }}>✅ Authenticated</span></p>
          <p><strong>Email:</strong> {currentUser.email}</p>
          <p><strong>Display Name:</strong> {currentUser.displayName || 'Not set'}</p>
          <p><strong>User ID:</strong> {currentUser.uid}</p>
          <p><strong>Role:</strong> {userRole || 'Not assigned'}</p>
          <p><strong>Email Verified:</strong> {currentUser.emailVerified ? '✅ Yes' : '❌ No'}</p>
          <button 
            onClick={signout}
            style={{
              backgroundColor: '#dc3545',
              color: 'white',
              border: 'none',
              padding: '8px 16px',
              borderRadius: '4px',
              cursor: 'pointer'
            }}
          >
            Sign Out
          </button>
        </div>
      ) : (
        <div>
          <p><strong>Status:</strong> <span style={{ color: 'red' }}>❌ Not Authenticated</span></p>
          <p>Please sign in or create an account to test the authentication.</p>
        </div>
      )}
    </div>
  );
};

export default AuthTest;
