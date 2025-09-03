import React, { createContext, useContext, useState, useEffect } from 'react';
import { 
  createUserWithEmailAndPassword, 
  signInWithEmailAndPassword, 
  signOut, 
  onAuthStateChanged,
  updateProfile,
  sendPasswordResetEmail,
  GoogleAuthProvider,
  signInWithPopup
} from 'firebase/auth';
import { auth } from '../firebase/config';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(null);
  const [userRole, setUserRole] = useState(null);
  const [loading, setLoading] = useState(true);

  // Sign up function
  const signup = async (email, password, displayName) => {
    try {
      console.log('Attempting to create user with email:', email);
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      console.log('User created successfully:', userCredential.user.uid);
      
      // Update profile with display name
      if (displayName) {
        try {
          await updateProfile(userCredential.user, {
            displayName: displayName
          });
          console.log('Profile updated with display name:', displayName);
        } catch (profileError) {
          console.warn('Failed to update profile:', profileError);
          // Don't throw error for profile update failure
        }
      }
      
      return userCredential;
    } catch (error) {
      console.error('Signup error:', error);
      throw error;
    }
  };

  // Sign in function
  const signin = async (email, password) => {
    try {
      console.log('Attempting to sign in with email:', email);
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      console.log('Sign in successful:', userCredential.user.uid);
      return userCredential;
    } catch (error) {
      console.error('Sign in error:', error);
      throw error;
    }
  };

  // Sign out function
  const signout = async () => {
    try {
      await signOut(auth);
    } catch (error) {
      throw error;
    }
  };

  // Password reset function
  const resetPassword = async (email) => {
    try {
      await sendPasswordResetEmail(auth, email);
    } catch (error) {
      throw error;
    }
  };

  // Update profile function
  const updateUserProfile = async (updates) => {
    try {
      await updateProfile(auth.currentUser, updates);
    } catch (error) {
      throw error;
    }
  };

  // Sign in with Google function
  const signInWithGoogle = async () => {
    try {
      const provider = new GoogleAuthProvider();
      // Add custom parameters for better UX
      provider.setCustomParameters({
        prompt: 'select_account'
      });
      
      const userCredential = await signInWithPopup(auth, provider);
      console.log('Google sign-in successful:', userCredential.user);
      
      // Set default role for Google users if they don't have one
      if (userCredential.user && !userRole) {
        setUserRole('buyer');
      }
      
      return userCredential;
    } catch (error) {
      console.error('Google sign-in error:', error);
      throw error;
    }
  };

  // Listen for auth state changes
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      setCurrentUser(user);
      
      if (user) {
        console.log('User authenticated:', user.email);
        // Set default role immediately for better UX
        setUserRole('buyer');
        
        try {
          // Get user role from backend (optional)
          const token = await user.getIdToken();
          const response = await fetch('http://localhost:5000/api/auth/me', {
            headers: {
              'Authorization': `Bearer ${token}`
            }
          });
          
          if (response.ok) {
            const data = await response.json();
            setUserRole(data.user.role);
            console.log('User role set to:', data.user.role);
          } else {
            console.log('Backend response not ok, keeping default role');
          }
        } catch (error) {
          console.error('Error fetching user role from backend:', error);
          console.log('Keeping default role due to backend error');
        }
      } else {
        console.log('User signed out');
        setUserRole(null);
      }
      
      setLoading(false);
    });

    return unsubscribe;
  }, []);

  // Function to manually set user role (for testing)
  const setUserRoleManually = (role) => {
    setUserRole(role);
    console.log('User role manually set to:', role);
  };

  const value = {
    currentUser,
    userRole,
    signup,
    signin,
    signInWithGoogle,
    signout,
    resetPassword,
    updateUserProfile,
    setUserRoleManually
  };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
};
