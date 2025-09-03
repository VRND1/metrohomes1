import React, { useState, useEffect } from 'react';
import { auth } from '../firebase/config';

const FirebaseTest = () => {
  const [firebaseStatus, setFirebaseStatus] = useState('Checking...');
  const [authStatus, setAuthStatus] = useState('Checking...');

  useEffect(() => {
    // Test Firebase initialization
    try {
      if (auth) {
        setFirebaseStatus('✅ Firebase Auth initialized successfully');
        console.log('Firebase Auth object:', auth);
      } else {
        setFirebaseStatus('❌ Firebase Auth not initialized');
      }
    } catch (error) {
      setFirebaseStatus(`❌ Firebase Auth error: ${error.message}`);
      console.error('Firebase Auth error:', error);
    }

    // Test auth state listener
    try {
      const unsubscribe = auth.onAuthStateChanged((user) => {
        if (user) {
          setAuthStatus(`✅ User authenticated: ${user.email}`);
        } else {
          setAuthStatus('ℹ️ No user authenticated');
        }
      });

      return () => unsubscribe();
    } catch (error) {
      setAuthStatus(`❌ Auth state listener error: ${error.message}`);
      console.error('Auth state listener error:', error);
    }
  }, []);

  return (
    <div style={{ 
      padding: '20px', 
      backgroundColor: '#f8f9fa', 
      borderRadius: '8px', 
      margin: '20px',
      border: '1px solid #dee2e6'
    }}>
      <h3>Firebase Connection Test</h3>
      <div>
        <p><strong>Firebase Auth Status:</strong> {firebaseStatus}</p>
        <p><strong>Auth State:</strong> {authStatus}</p>
      </div>
      
      <div style={{ marginTop: '20px' }}>
        <h4>Debug Information:</h4>
        <p><strong>Auth Object:</strong> {auth ? 'Available' : 'Not Available'}</p>
        <p><strong>Current User:</strong> {auth?.currentUser ? auth.currentUser.email : 'None'}</p>
        <p><strong>App Config:</strong> {auth?.app?.options?.projectId || 'Not Available'}</p>
      </div>
    </div>
  );
};

export default FirebaseTest;
