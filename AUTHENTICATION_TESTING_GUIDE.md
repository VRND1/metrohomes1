# Authentication Testing Guide

## 🚀 Complete Authentication System Implementation

Your Metro Homes application now has a fully functional authentication system with the following features:

### ✅ Features Implemented

1. **Dedicated Signup Page** (`/signup`)
   - Full name, email, password, and confirm password fields
   - Phone number (optional)
   - User type selection (Buyer/Seller/Both)
   - Form validation
   - Google signup integration

2. **Enhanced Login Page** (`/login`)
   - Email and password login
   - Google login integration
   - Toggle between login and signup modes
   - Improved error handling

3. **Google Authentication**
   - One-click Google sign-in/sign-up
   - Automatic account creation
   - Proper error handling for popup blocks

4. **Navigation Integration**
   - Sign Up and Login buttons in navbar
   - User dropdown with profile and dashboard links
   - Role-based navigation

5. **Authentication Context**
   - User state management
   - Role-based access control
   - Automatic session handling

## 🧪 Testing Instructions

### 1. Test Signup Flow

1. **Navigate to Signup Page**
   - Click "Sign Up" button in the navbar
   - Or go to `/signup` directly

2. **Test Email/Password Signup**
   - Fill in all required fields:
     - Full Name: "Test User"
     - Email: "test@example.com"
     - Password: "password123"
     - Confirm Password: "password123"
     - Phone: "1234567890" (optional)
     - User Type: "Buy Properties"
   - Click "Create Account"
   - Should redirect to login page after successful signup

3. **Test Google Signup**
   - Click "Sign up with Google"
   - Select your Google account
   - Should create account and redirect to home page

### 2. Test Login Flow

1. **Navigate to Login Page**
   - Click "Login" button in the navbar
   - Or go to `/login` directly

2. **Test Email/Password Login**
   - Enter the email and password you used during signup
   - Click "Sign In"
   - Should redirect to home page after successful login

3. **Test Google Login**
   - Click "Continue with Google"
   - Select your Google account
   - Should log in and redirect to home page

### 3. Test Authentication Status

1. **Check Authentication Status**
   - Go to `/auth-test` to see current authentication status
   - Should show user details, role, and email verification status

2. **Test User Dropdown**
   - After login, click on your name in the navbar
   - Should show dropdown with:
     - Profile link
     - Role-based dashboard links
     - Sign Out option

3. **Test Sign Out**
   - Click "Sign Out" in the user dropdown
   - Should redirect to home page
   - Navbar should show "Sign Up" and "Login" buttons again

### 4. Test Error Handling

1. **Test Invalid Email**
   - Try signing up with "invalid-email"
   - Should show "Please enter a valid email address"

2. **Test Weak Password**
   - Try signing up with password "123"
   - Should show "Password should be at least 6 characters"

3. **Test Password Mismatch**
   - Enter different passwords in password and confirm password fields
   - Should show "Passwords do not match"

4. **Test Existing Email**
   - Try signing up with an email that already exists
   - Should show "An account with this email already exists"

5. **Test Google Popup Block**
   - Block popups for the site
   - Try Google sign-in
   - Should show "Google sign-in popup was blocked"

## 🔧 Firebase Configuration

Your Firebase configuration is already set up in `src/firebase/config.js`:

```javascript
const firebaseConfig = {
  apiKey: "AIzaSyDBWVNn1IbGR1htrDHuo1UIBhuE5DdbdU0",
  authDomain: "metro-homes-19aa9.firebaseapp.com",
  projectId: "metro-homes-19aa9",
  storageBucket: "metro-homes-19aa9.firebasestorage.app",
  messagingSenderId: "816589037532",
  appId: "1:816589037532:web:e87833e8ecb6f66c387919"
};
```

## 🎯 Key Features

### User Experience
- **Responsive Design**: Works on all device sizes
- **Loading States**: Visual feedback during authentication
- **Error Messages**: Clear, user-friendly error messages
- **Success Messages**: Confirmation of successful actions
- **Form Validation**: Client-side validation for better UX

### Security
- **Firebase Authentication**: Industry-standard security
- **Password Requirements**: Minimum 6 characters
- **Email Validation**: Proper email format validation
- **Session Management**: Automatic session handling

### Integration
- **Role-Based Access**: Different user types (buyer/seller)
- **Protected Routes**: Secure pages that require authentication
- **Navigation**: Seamless integration with existing navigation
- **Backend Integration**: Ready for backend role management

## 🚨 Troubleshooting

### Common Issues

1. **"Firebase not initialized" error**
   - Check browser console for Firebase errors
   - Verify Firebase configuration in `src/firebase/config.js`

2. **Google sign-in not working**
   - Ensure popups are allowed for the site
   - Check if Google provider is enabled in Firebase Console
   - Verify domain is authorized in Firebase Console

3. **Backend connection errors**
   - Check if backend server is running on `http://localhost:5000`
   - Verify CORS settings in backend
   - Check network tab for API errors

4. **Role not assigned**
   - Check `/auth-test` page for role status
   - Verify backend role assignment logic
   - Check browser console for role-related errors

### Debug Mode

Enable debug logging by adding this to browser console:
```javascript
localStorage.setItem('debug', 'firebase:*');
```

## 📱 Mobile Testing

Test the authentication system on mobile devices:
1. **Responsive Design**: Forms should adapt to small screens
2. **Touch Interactions**: Buttons should be easily tappable
3. **Google Sign-in**: Should work on mobile browsers
4. **Form Validation**: Should work properly on mobile keyboards

## 🔄 Next Steps

After testing the authentication system:

1. **Backend Integration**: Connect with your backend API for user management
2. **Email Verification**: Enable email verification in Firebase Console
3. **Password Reset**: Implement password reset functionality
4. **Profile Management**: Create user profile management pages
5. **Role Management**: Implement admin role assignment
6. **Social Login**: Add more social login providers (Facebook, Twitter, etc.)

## 📞 Support

If you encounter any issues:

1. Check the browser console for JavaScript errors
2. Verify Firebase Console for authentication logs
3. Test with the `/auth-test` page to see current status
4. Check network tab for API request/response issues

---

**Happy testing! 🎉**
