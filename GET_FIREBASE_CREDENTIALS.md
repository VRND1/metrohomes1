# 🔥 Get Your Firebase Credentials (5 minutes)

## Step 1: Go to Firebase Console
1. Open: https://console.firebase.google.com/
2. Sign in with your Google account

## Step 2: Create Project
1. Click "Create a project"
2. Name: "metro-homes"
3. Click "Continue"
4. Skip Google Analytics (optional)
5. Click "Create project"

## Step 3: Enable Authentication
1. Click "Authentication" in left sidebar
2. Click "Get started"
3. Click "Sign-in method" tab
4. Enable "Email/Password"
5. Click "Save"

## Step 4: Get Your Config
1. Click gear icon (⚙️) next to "Project Overview"
2. Click "Project settings"
3. Scroll down to "Your apps"
4. Click web icon (</>)
5. Register app: "metro-homes-web"
6. **Copy the config object**

## Step 5: Update Your Code
1. Open `src/firebase/config.js`
2. Replace the placeholder values with your actual config
3. Save the file

## Your Config Will Look Like This:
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

## Need Help?
- The app will now run with temporary config
- Authentication won't work until you add real credentials
- Follow the steps above to get your real Firebase config
