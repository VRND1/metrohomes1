# Firebase Authentication Setup Guide

## 🚀 Complete Firebase Integration for Metro Homes

This guide will help you set up Firebase Authentication in your Metro Homes application.

## Prerequisites

- Node.js and npm installed
- A Firebase project (create one at [Firebase Console](https://console.firebase.google.com/))

## Step 1: Create Firebase Project

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Click "Create a project" or "Add project"
3. Enter project name: "metro-homes"
4. Enable Google Analytics (optional)
5. Click "Create project"

## Step 2: Enable Authentication

1. In your Firebase project, go to "Authentication" in the left sidebar
2. Click "Get started"
3. Go to "Sign-in method" tab
4. Enable "Email/Password" provider
5. Click "Save"

## Step 3: Get Firebase Configuration

1. In Firebase Console, click the gear icon (⚙️) next to "Project Overview"
2. Select "Project settings"
3. Scroll down to "Your apps" section
4. Click the web icon (</>)
5. Register your app with a nickname (e.g., "metro-homes-web")
6. Copy the configuration object

## Step 4: Update Firebase Config

Replace the placeholder values in `src/firebase/config.js` with your actual Firebase configuration:

```javascript
const firebaseConfig = {
  apiKey: "your-actual-api-key",
  authDomain: "your-project-id.firebaseapp.com",
  projectId: "your-project-id",
  storageBucket: "your-project-id.appspot.com",
  messagingSenderId: "your-messaging-sender-id",
  appId: "your-app-id"
};
```

## Step 5: Test the Integration

1. Start your development server:
   ```bash
   npm start
   ```

2. Navigate to `/login` in your browser
3. Try creating a new account or signing in
4. Check the browser console for any errors

## Features Implemented

### ✅ Authentication Features
- **User Registration**: Create new accounts with email/password
- **User Login**: Sign in with existing credentials
- **User Logout**: Sign out functionality
- **Password Reset**: Reset forgotten passwords
- **Profile Management**: Update user profiles
- **Protected Routes**: Secure pages that require authentication

### ✅ UI/UX Features
- **Responsive Design**: Works on all device sizes
- **Error Handling**: Clear error messages for authentication issues
- **Loading States**: Visual feedback during authentication processes
- **Success Notifications**: Confirmation messages for successful actions
- **Form Validation**: Client-side validation for better UX

### ✅ Security Features
- **Firebase Security**: Industry-standard authentication
- **Password Requirements**: Minimum 6 characters
- **Email Verification**: Built-in email verification (can be enabled)
- **Session Management**: Automatic session handling

## Usage Examples

### Creating a New Account
1. Go to `/login`
2. Click "Sign Up" to switch to registration mode
3. Fill in your details:
   - Full Name
   - Email Address
   - Password (minimum 6 characters)
   - Confirm Password
4. Click "Create Account"

### Signing In
1. Go to `/login`
2. Enter your email and password
3. Click "Sign In"

### Signing Out
1. Click on your name in the top-right corner of the navbar
2. Select "Sign Out" from the dropdown menu

## File Structure

```
src/
├── contexts/
│   ├── AuthContext.jsx          # Authentication state management
│   └── LanguageContext.jsx      # Language translation
├── firebase/
│   └── config.js               # Firebase configuration
├── components/
│   ├── Loginpage.jsx           # Login/Registration form
│   ├── Navbar.jsx              # Updated with user status
│   ├── ProtectedRoute.jsx      # Route protection component
│   └── Sidebar.jsx             # Updated with translations
├── styles/
│   ├── Login.css               # Login form styling
│   └── Navbar.css              # Updated navbar styling
└── App.jsx                     # Updated with AuthProvider
```

## Error Handling

The application handles common Firebase authentication errors:

- **User not found**: No account with the provided email
- **Wrong password**: Incorrect password for existing account
- **Email already in use**: Account already exists with that email
- **Weak password**: Password doesn't meet requirements
- **Invalid email**: Email format is incorrect
- **Too many requests**: Rate limiting for failed attempts

## Customization

### Adding More Authentication Methods

To add Google, Facebook, or other providers:

1. Enable them in Firebase Console
2. Update the AuthContext with additional sign-in methods
3. Add UI components for the new providers

### Styling Customization

- Modify `src/styles/Login.css` for login form styling
- Update `src/styles/Navbar.css` for navbar appearance
- Customize colors, fonts, and layouts as needed

### Adding User Roles

To implement user roles (admin, buyer, seller):

1. Create a users collection in Firestore
2. Store role information with user data
3. Add role-based route protection
4. Update UI based on user roles

## Troubleshooting

### Common Issues

1. **"Firebase not initialized" error**
   - Check your Firebase configuration in `config.js`
   - Ensure all required fields are filled

2. **"Permission denied" error**
   - Check Firebase Authentication settings
   - Ensure Email/Password provider is enabled

3. **"Network error"**
   - Check your internet connection
   - Verify Firebase project is active

4. **"Invalid API key"**
   - Double-check your Firebase configuration
   - Ensure you copied the correct values

### Debug Mode

Enable debug logging by adding this to your browser console:
```javascript
localStorage.setItem('debug', 'firebase:*');
```

## Security Best Practices

1. **Never commit Firebase config to public repositories**
2. **Use environment variables for sensitive data**
3. **Enable Firebase Security Rules**
4. **Implement proper error handling**
5. **Use HTTPS in production**

## Next Steps

1. **Add User Profiles**: Create profile management pages
2. **Implement Role-Based Access**: Add admin/user roles
3. **Add Social Login**: Google, Facebook, etc.
4. **Email Verification**: Enable email verification
5. **Password Reset**: Implement password reset flow
6. **User Dashboard**: Create user dashboard pages

## Support

If you encounter any issues:

1. Check the Firebase Console for error logs
2. Review the browser console for JavaScript errors
3. Verify your Firebase configuration
4. Check the Firebase documentation for updates

---

**Happy coding! 🏠✨**
