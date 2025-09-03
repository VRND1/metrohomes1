# 🔐 Google Authentication Setup Guide

## ✅ What's Been Added

### Frontend Updates:
- **AuthContext.jsx**: Added `signInWithGoogle` function using `GoogleAuthProvider` and `signInWithPopup`
- **Loginpage.jsx**: Added Google sign-in button with proper styling and error handling
- **AuthDemo.jsx**: Added Google sign-in button for testing
- **Login.css**: Added styles for Google sign-in button and divider

## 🚀 How to Enable Google Authentication

### 1. Go to Firebase Console
1. Visit [Firebase Console](https://console.firebase.google.com/)
2. Select your project: **metro-homes-19aa9**

### 2. Enable Google Authentication
1. In the left sidebar, click **Authentication**
2. Click on the **Sign-in method** tab
3. Find **Google** in the list of providers
4. Click on **Google** to configure it

### 3. Configure Google Provider
1. **Enable** Google authentication by toggling the switch
2. **Project support email**: Choose your email or create a new one
3. **Web SDK configuration**:
   - **Web client ID**: This will be auto-generated
   - **Web client secret**: This will be auto-generated
4. Click **Save**

### 4. Add Authorized Domains (Optional)
1. In Authentication → Settings → Authorized domains
2. Add your domain (for production) or keep localhost for development

## 🧪 Testing Google Sign-in

### 1. Test in Login Page
1. Go to: `http://localhost:3000/login`
2. Click the **"Continue with Google"** button
3. Select your Google account
4. You should be redirected back and logged in

### 2. Test in Auth Demo
1. Go to: `http://localhost:3000/auth-demo`
2. Click the **"Google Sign-in"** button
3. Select your Google account
4. Test the backend integration

## 🔧 How It Works

### Frontend Flow:
1. User clicks "Continue with Google"
2. Firebase opens Google sign-in popup
3. User selects Google account and authorizes
4. Firebase returns user credentials
5. Frontend gets ID token and sends to backend
6. Backend verifies token with Firebase Admin SDK

### Backend Response:
```json
{
  "message": "You are authorized!",
  "user": {
    "uid": "google_uid_123...",
    "email": "user@gmail.com",
    "email_verified": true,
    "name": "User Name",
    "picture": "https://...",
    "iat": 169...,
    "exp": 169...
  }
}
```

## 🛡️ Security Features

- ✅ **Google OAuth 2.0** - Secure authentication
- ✅ **Firebase ID Token Verification** - Backend validates tokens
- ✅ **Email Verification** - Google accounts are pre-verified
- ✅ **Profile Information** - Name, email, profile picture available

## 🎯 Benefits of Google Sign-in

1. **No Password Required** - Users don't need to remember passwords
2. **Pre-verified Email** - Google accounts are already verified
3. **Profile Information** - Get user's name and profile picture
4. **Higher Security** - Google's security standards
5. **Better UX** - Faster sign-in process

## 🐛 Troubleshooting

### If Google sign-in doesn't work:
1. **Check Firebase Console** - Ensure Google provider is enabled
2. **Check Browser Console** - Look for error messages
3. **Allow Popups** - Make sure popups aren't blocked
4. **Check Domain** - Ensure localhost is in authorized domains

### Common Error Messages:
- `auth/popup-closed-by-user` - User closed the popup
- `auth/popup-blocked` - Browser blocked the popup
- `auth/unauthorized-domain` - Domain not authorized in Firebase

## 🎉 Next Steps

1. **Test the integration** with your Google account
2. **Customize the UI** - Add your logo or branding
3. **Add more providers** - Facebook, Twitter, etc.
4. **Implement user profiles** - Store additional user data
5. **Add admin features** - User management dashboard

---

**Your Google authentication is now ready! 🚀**

**Test it at**: `http://localhost:3000/login`
