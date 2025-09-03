import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import '../styles/Login.css';

const MainAdminSetup = () => {
  const navigate = useNavigate();
  const { signup } = useAuth();
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [messageType, setMessageType] = useState('');

  const createMainAdminAccount = async () => {
    setLoading(true);
    setMessage('');
    
    try {
      // Create the main admin account
      await signup(
        'vrndasso@gmail.com',
        'Admin@2024#Secure', // Secure password for main admin
        'Main Administrator'
      );
      
      setMessage('Main admin account created successfully! You can now login with vrndasso@gmail.com');
      setMessageType('success');
      
      setTimeout(() => {
        navigate('/login');
      }, 3000);
      
    } catch (error) {
      console.error('Account creation error:', error);
      if (error.code === 'auth/email-already-in-use') {
        setMessage('Main admin account already exists! You can login with vrndasso@gmail.com');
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
          <h2>Main Admin Setup</h2>
          <p>Create the main administrator account</p>
        </div>

        {message && (
          <div className={`message ${messageType === 'error' ? 'error-message' : 'success-message'}`}>
            {message}
          </div>
        )}

        <div style={{ textAlign: 'center', marginBottom: '20px' }}>
          <p><strong>Email:</strong> vrndasso@gmail.com</p>
          <p><strong>Password:</strong> Admin@2024#Secure</p>
          <p><strong>Name:</strong> Main Administrator</p>
          <p style={{ fontSize: '12px', color: '#6c757d', marginTop: '10px' }}>
            ⚠️ Please save this password securely - you'll need it to access admin features
          </p>
        </div>

        <button 
          onClick={createMainAdminAccount}
          className="login-button"
          disabled={loading}
        >
          {loading ? 'Creating Main Admin Account...' : 'Create Main Admin Account'}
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

export default MainAdminSetup;
