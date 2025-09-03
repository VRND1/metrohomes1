import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import '../styles/Login.css';

const AccountSetup = () => {
  const navigate = useNavigate();
  const { signup } = useAuth();
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [messageType, setMessageType] = useState('');

  const createTestAccount = async () => {
    setLoading(true);
    setMessage('');
    
    try {
      // Create the account that's showing the login error
      await signup(
        'kalabandalapatimounika@gmail.com',
        'Mouni@#1323',
        'Mounika Kalabandalapati'
      );
      
      setMessage('Account created successfully! You can now login.');
      setMessageType('success');
      
      setTimeout(() => {
        navigate('/login');
      }, 3000);
      
    } catch (error) {
      console.error('Account creation error:', error);
      if (error.code === 'auth/email-already-in-use') {
        setMessage('Account already exists! You can now login.');
        setMessageType('success');
        setTimeout(() => {
          navigate('/login');
        }, 3000);
      } else {
        setMessage(`Error: ${error.message}`);
        setMessageType('error');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <div className="login-header">
          <h2>Account Setup</h2>
          <p>Create the test account for login</p>
        </div>

        {message && (
          <div className={`message ${messageType === 'error' ? 'error-message' : 'success-message'}`}>
            {message}
          </div>
        )}

        <div style={{ textAlign: 'center', marginBottom: '20px' }}>
          <p><strong>Email:</strong> kalabandalapatimounika@gmail.com</p>
          <p><strong>Password:</strong> Mouni@#1323</p>
          <p><strong>Name:</strong> Mounika Kalabandalapati</p>
        </div>

        <button 
          onClick={createTestAccount}
          className="login-button"
          disabled={loading}
        >
          {loading ? 'Creating Account...' : 'Create Test Account'}
        </button>

        <div className="back-to-home">
          <button 
            type="button" 
            className="back-button" 
            onClick={() => navigate('/login')}
          >
            ← Back to Login
          </button>
        </div>
      </div>
    </div>
  );
};

export default AccountSetup;
