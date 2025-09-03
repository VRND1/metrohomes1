# 🔥 QUICK FIX: Firebase Configuration Error

## The Problem
You're seeing "An error occurred. Please try again." because Firebase isn't properly configured.

## The Solution (5 minutes)

### Step 1: Create Firebase Project
1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Click "Create a project"
3. Name it "metro-homes" (or any name you like)
4. Click "Continue" (skip Google Analytics if you want)
5. Click "Create project"

### Step 2: Enable Authentication
1. In your project, click "Authentication" in the left sidebar
2. Click "Get started"
3. Go to "Sign-in method" tab
4. Enable "Email/Password"
5. Click "Save"

### Step 3: Get Your Config
1. Click the gear icon (⚙️) next to "Project Overview"
2. Click "Project settings"
3. Scroll down to "Your apps"
4. Click the web icon (</>)
5. Register app with nickname "metro-homes-web"
6. **Copy the config object** (it looks like this):

```javascript
const firebaseConfig = {
  apiKey: "AIzaSyC1234567890abcdefghijklmnopqrstuvwxyz",
  authDomain: "metro-homes-12345.firebaseapp.com",
  projectId: "metro-homes-12345",
  storageBucket: "metro-homes-12345.appspot.com",
  messagingSenderId: "123456789012",
  appId: "1:123456789012:web:abcdef1234567890"
};
```

### Step 4: Update Your Code
1. Open `src/firebase/config.js`
2. Replace the placeholder values with your actual config
3. Save the file

### Step 5: Test
1. Restart your development server: `npm start`
2. Go to `/login`
3. Try creating an account - it should work now!

## Example of Updated Config

Your `src/firebase/config.js` should look like this:

```javascript
const firebaseConfig = {
  apiKey: "AIzaSyC1234567890abcdefghijklmnopqrstuvwxyz",           // Your actual API key
  authDomain: "metro-homes-12345.firebaseapp.com",                 // Your actual auth domain
  projectId: "metro-homes-12345",                                  // Your actual project ID
  storageBucket: "metro-homes-12345.appspot.com",                 // Your actual storage bucket
  messagingSenderId: "123456789012",                              // Your actual sender ID
  appId: "1:123456789012:web:abcdef1234567890"                    // Your actual app ID
};
```

## Still Having Issues?

1. **Check the browser console** (F12) for error messages
2. **Make sure you copied the entire config** from Firebase
3. **Restart your development server** after making changes
4. **Check that Email/Password authentication is enabled** in Firebase

## Need Help?

- Check the full setup guide: `FIREBASE_SETUP.md`
- Look at the browser console for specific error messages
- Make sure your Firebase project is active and not paused

---

**This should fix the "An error occurred" message! 🎉**
