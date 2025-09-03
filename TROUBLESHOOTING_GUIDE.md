# 🔧 Authentication Troubleshooting Guide

## 🚨 Common Issues and Solutions

### 1. "An error occurred. Please try again." Error

This generic error usually indicates one of the following issues:

#### **Solution A: Check Firebase Configuration**
1. Go to `/firebase-test` to verify Firebase is properly initialized
2. Check browser console for Firebase errors
3. Verify your Firebase project is active in Firebase Console

#### **Solution B: Check Network Connection**
1. Ensure you have a stable internet connection
2. Check if Firebase services are accessible
3. Try refreshing the page

#### **Solution C: Clear Browser Cache**
1. Clear browser cache and cookies
2. Try in an incognito/private window
3. Disable browser extensions temporarily

### 2. Firebase Not Initialized

**Symptoms:**
- Firebase Auth object is null
- Console shows "Firebase not initialized" errors

**Solutions:**
1. Check `src/firebase/config.js` for correct configuration
2. Verify Firebase project is active
3. Ensure all required Firebase services are enabled

### 3. Google Sign-in Not Working

**Symptoms:**
- Google popup doesn't appear
- "Popup blocked" error messages

**Solutions:**
1. Allow popups for your domain
2. Check if Google provider is enabled in Firebase Console
3. Verify authorized domains in Firebase Console

### 4. Backend Connection Issues

**Symptoms:**
- Role assignment not working
- Network errors in console

**Solutions:**
1. Ensure backend server is running on `http://localhost:5000`
2. Check CORS settings in backend
3. Verify backend API endpoints

## 🧪 Testing Steps

### Step 1: Test Firebase Connection
1. Navigate to `/firebase-test`
2. Check if Firebase Auth is initialized
3. Verify auth state listener is working

### Step 2: Test Authentication Flow
1. Go to `/signup`
2. Try creating a test account
3. Check browser console for detailed error messages

### Step 3: Test Login Flow
1. Go to `/login`
2. Try signing in with test credentials
3. Monitor console for authentication errors

### Step 4: Check Authentication Status
1. Go to `/auth-test`
2. Verify user authentication status
3. Check user role assignment

## 🔍 Debug Information

### Browser Console Commands
```javascript
// Check Firebase Auth object
console.log('Auth object:', auth);

// Check current user
console.log('Current user:', auth.currentUser);

// Check Firebase config
console.log('Firebase config:', auth.app.options);

// Enable Firebase debug mode
localStorage.setItem('debug', 'firebase:*');
```

### Network Tab
1. Open browser DevTools
2. Go to Network tab
3. Try authentication
4. Look for failed requests to Firebase

## 🛠️ Manual Fixes

### Fix 1: Reset Firebase Configuration
If Firebase is not working, try reinitializing:

```javascript
// In browser console
import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';

const firebaseConfig = {
  apiKey: "AIzaSyDBWVNn1IbGR1htrDHuo1UIBhuE5DdbdU0",
  authDomain: "metro-homes-19aa9.firebaseapp.com",
  projectId: "metro-homes-19aa9",
  storageBucket: "metro-homes-19aa9.firebasestorage.app",
  messagingSenderId: "816589037532",
  appId: "1:816589037532:web:e87833e8ecb6f66c387919"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
```

### Fix 2: Clear Local Storage
```javascript
// Clear all authentication data
localStorage.clear();
sessionStorage.clear();
```

### Fix 3: Test with Simple Credentials
Use these test credentials:
- Email: `test@example.com`
- Password: `password123`

## 📞 Support Steps

If issues persist:

1. **Check Console Logs**: Look for specific error messages
2. **Test Firebase Connection**: Use `/firebase-test` route
3. **Verify Network**: Check internet connection
4. **Clear Cache**: Clear browser cache and cookies
5. **Try Different Browser**: Test in Chrome, Firefox, or Edge
6. **Check Firebase Console**: Verify project settings

## 🎯 Quick Fix Checklist

- [ ] Firebase project is active
- [ ] Email/password authentication is enabled
- [ ] Google authentication is enabled
- [ ] Domain is authorized in Firebase Console
- [ ] Backend server is running (if using)
- [ ] Browser allows popups
- [ ] Network connection is stable
- [ ] No browser extensions are interfering

## 🚀 Emergency Reset

If nothing works:

1. Clear all browser data
2. Restart the development server
3. Try in incognito mode
4. Check Firebase Console for any service issues
5. Verify Firebase configuration is correct

---

**Need more help?** Check the browser console for specific error messages and share them for targeted assistance.
