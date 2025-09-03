import React, { useState } from "react";
import { auth } from "../firebase/config";
import { createUserWithEmailAndPassword, signInWithEmailAndPassword, signOut, GoogleAuthProvider, signInWithPopup } from "firebase/auth";

function AuthDemo() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  // Signup
  const handleSignup = async () => {
    setLoading(true);
    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      
      // Get ID token after signup
      const token = await userCredential.user.getIdToken();
      console.log("Signup ID Token:", token);

      alert("✅ User registered successfully!");
    } catch (error) {
      console.error("Signup error:", error);
      alert(error.message);
    } finally {
      setLoading(false);
    }
  };

  // Login
  const handleLogin = async () => {
    setLoading(true);
    try {
      const userCredential = await signInWithEmailAndPassword(auth, email, password);

      // Get ID token
      const token = await userCredential.user.getIdToken();
      console.log("Login ID Token:", token);

      alert("✅ Logged in successfully!");
    } catch (error) {
      console.error("Login error:", error);
      alert(error.message);
    } finally {
      setLoading(false);
    }
  };

  // Google Sign-in
  const handleGoogleSignIn = async () => {
    setLoading(true);
    try {
      const provider = new GoogleAuthProvider();
      const userCredential = await signInWithPopup(auth, provider);
      
      // Get ID token after Google sign-in
      const token = await userCredential.user.getIdToken();
      console.log("Google Sign-in ID Token:", token);

      alert("✅ Signed in with Google successfully!");
    } catch (error) {
      console.error("Google sign-in error:", error);
      alert(error.message);
    } finally {
      setLoading(false);
    }
  };

  // Test Protected Route
  const handleTestProtected = async () => {
    try {
      const token = await auth.currentUser?.getIdToken();
      if (!token) {
        alert("❌ Please login first!");
        return;
      }

      const res = await fetch("http://localhost:5000/protected", {
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await res.json();
      console.log("Protected route response:", data);
      
      if (res.ok) {
        alert(`✅ Protected route accessed! User: ${data.user.email}`);
      } else {
        alert(`❌ Error: ${data.error}`);
      }
    } catch (error) {
      console.error("Protected route error:", error);
      alert(`❌ Error: ${error.message}`);
    }
  };

  // Test Authentication
  const handleTestAuth = async () => {
    try {
      const token = await auth.currentUser?.getIdToken();
      if (!token) {
        alert("❌ Please login first!");
        return;
      }

      const res = await fetch("http://localhost:5000/auth/test", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await res.json();
      console.log("Auth test response:", data);
      
      if (res.ok) {
        alert(`✅ Authentication test successful! User: ${data.user.email}`);
      } else {
        alert(`❌ Error: ${data.error}`);
      }
    } catch (error) {
      console.error("Auth test error:", error);
      alert(`❌ Error: ${error.message}`);
    }
  };

  // Logout
  const handleLogout = async () => {
    try {
      await signOut(auth);
      alert("🚪 Logged out");
    } catch (error) {
      alert(error.message);
    }
  };

  return (
    <div style={{ padding: '20px', maxWidth: '500px', margin: '0 auto' }}>
      <h2>Firebase + Node.js Auth Demo</h2>
      <div style={{ marginBottom: '10px' }}>
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={{ width: '100%', padding: '8px', marginBottom: '10px' }}
        />
      </div>
      <div style={{ marginBottom: '10px' }}>
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={{ width: '100%', padding: '8px', marginBottom: '10px' }}
        />
      </div>
      <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', marginBottom: '10px' }}>
        <button 
          onClick={handleSignup}
          disabled={loading}
          style={{ 
            padding: '10px 20px', 
            backgroundColor: '#4CAF50', 
            color: 'white', 
            border: 'none', 
            borderRadius: '4px',
            cursor: loading ? 'not-allowed' : 'pointer',
            opacity: loading ? 0.6 : 1
          }}
        >
          {loading ? 'Signing Up...' : 'Sign Up'}
        </button>
        <button 
          onClick={handleLogin}
          disabled={loading}
          style={{ 
            padding: '10px 20px', 
            backgroundColor: '#2196F3', 
            color: 'white', 
            border: 'none', 
            borderRadius: '4px',
            cursor: loading ? 'not-allowed' : 'pointer',
            opacity: loading ? 0.6 : 1
          }}
        >
          {loading ? 'Logging In...' : 'Login'}
        </button>
        <button 
          onClick={handleGoogleSignIn}
          disabled={loading}
          style={{ 
            padding: '10px 20px', 
            backgroundColor: '#DB4437', 
            color: 'white', 
            border: 'none', 
            borderRadius: '4px',
            cursor: loading ? 'not-allowed' : 'pointer',
            opacity: loading ? 0.6 : 1
          }}
        >
          {loading ? 'Signing In...' : 'Google Sign-in'}
        </button>
        <button 
          onClick={handleLogout}
          style={{ 
            padding: '10px 20px', 
            backgroundColor: '#f44336', 
            color: 'white', 
            border: 'none', 
            borderRadius: '4px',
            cursor: 'pointer'
          }}
        >
          Logout
        </button>
      </div>
      <div style={{ marginTop: '20px' }}>
        <button 
          onClick={handleTestProtected}
          style={{ 
            padding: '10px 20px', 
            backgroundColor: '#FF9800', 
            color: 'white', 
            border: 'none', 
            borderRadius: '4px',
            cursor: 'pointer',
            width: '100%',
            marginBottom: '10px'
          }}
        >
          Test Protected Route
        </button>
        <button 
          onClick={handleTestAuth}
          style={{ 
            padding: '10px 20px', 
            backgroundColor: '#9C27B0', 
            color: 'white', 
            border: 'none', 
            borderRadius: '4px',
            cursor: 'pointer',
            width: '100%'
          }}
        >
          Test Authentication
        </button>
      </div>
      <div style={{ marginTop: '20px', fontSize: '12px', color: '#666' }}>
        <p>📝 Check browser console for detailed logs</p>
        <p>🔑 Firebase ID tokens are automatically sent to backend</p>
        <p>🛡️ Backend verifies tokens with Firebase Admin SDK</p>
        <p>🚀 Backend running on http://localhost:5000</p>
      </div>
    </div>
  );
}

export default AuthDemo;
