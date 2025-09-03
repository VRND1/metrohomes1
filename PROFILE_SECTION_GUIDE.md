# 📍 Profile Section Guide - Metro Homes

## Overview

The profile section is now available in **multiple locations** throughout the application, providing users with easy access to manage their account information.

## 🎯 Profile Section Locations

### 1. **🆕 Dedicated Profile Page** (NEW!)
- **URL**: `/profile`
- **Access**: Navbar → User Dropdown → "Profile"
- **Features**: 
  - ✅ **Standalone page** with beautiful design
  - ✅ **Role-specific fields** (buyer/seller/admin)
  - ✅ **Real-time API integration**
  - ✅ **Responsive design**
  - ✅ **Back to dashboard** navigation
  - ✅ **Save functionality** with feedback

### 2. **📊 Dashboard Profile Tabs**
- **Buyer Dashboard**: `/buyer-dashboard` → "Profile" tab
- **Seller Dashboard**: `/seller-dashboard` → "Profile" tab
- **Features**: 
  - ✅ Integrated within dashboard interface
  - ✅ Quick access while using dashboard
  - ✅ Consistent with dashboard design

## 🚀 How to Access Profile Section

### **Method 1: Navbar Profile Link** (Recommended)
1. **Login** to your account
2. **Click** on your name/avatar in the top-right navbar
3. **Select** "Profile" from the dropdown menu
4. **Navigate** to the dedicated profile page

### **Method 2: Dashboard Profile Tab**
1. **Login** to your account
2. **Navigate** to your dashboard:
   - Buyers: `/buyer-dashboard`
   - Sellers: `/seller-dashboard`
   - Admins: `/admin-dashboard`
3. **Click** the "Profile" tab in the sidebar

## 📋 Profile Features by Role

### **👤 All Users**
- **Basic Information**:
  - Full Name (editable)
  - Email (read-only)
  - Phone Number (editable)
  - Role Badge (display only)

### **🏘️ Buyer Profile**
- **Basic Information** (as above)
- **Buyer Preferences**:
  - Preferred Location
  - Budget Range ($1M - $2M, $2M - $5M, $5M - $10M, $10M+)

### **🏠 Seller Profile**
- **Basic Information** (as above)
- **Professional Information**:
  - Company Name (optional)
  - License Number (optional)
  - Years of Experience (0-1, 1-3, 3-5, 5+)

### **👑 Admin Profile**
- **Basic Information** (as above)
- **Admin-specific features** (future enhancement)

## 🎨 Profile Page Design

### **Visual Features**
- **Gradient background** with modern design
- **Profile avatar** with user icon
- **Role-specific color coding**:
  - Admin: Red badge
  - Seller: Green badge
  - Buyer: Blue badge
- **Responsive layout** for mobile devices
- **Loading states** and success/error messages

### **User Experience**
- **Form validation** and error handling
- **Auto-save feedback** with success messages
- **Back navigation** to appropriate dashboard
- **Sign out** functionality
- **Real-time updates** via API calls

## 🔧 Technical Implementation

### **Files Created**
1. **`src/pages/Profile.jsx`** - Main profile component
2. **`src/styles/Profile.css`** - Profile page styling
3. **Route added** to `src/App.jsx` - `/profile` route

### **API Integration**
- **GET** `/api/{role}/profile` - Load user profile data
- **PUT** `/api/{role}/profile` - Update user profile
- **Authentication** via Firebase tokens
- **Role-based** API endpoints

### **Security Features**
- **Protected route** with role-based access
- **Token validation** on all API calls
- **Data isolation** by user role
- **Input sanitization** and validation

## 📱 Mobile Responsiveness

### **Mobile Features**
- **Responsive grid** layout
- **Touch-friendly** form inputs
- **Optimized spacing** for mobile screens
- **Full-width** save button on mobile
- **Collapsible** header on small screens

## 🔄 Navigation Flow

```
Login → Navbar → Profile Dropdown → Profile Page
                ↓
            Dashboard → Profile Tab
```

## 🎯 Quick Access Methods

### **For Buyers**
1. **Direct URL**: `http://localhost:3000/profile`
2. **Navbar**: User dropdown → Profile
3. **Dashboard**: Buyer Dashboard → Profile tab

### **For Sellers**
1. **Direct URL**: `http://localhost:3000/profile`
2. **Navbar**: User dropdown → Profile
3. **Dashboard**: Seller Dashboard → Profile tab

### **For Admins**
1. **Direct URL**: `http://localhost:3000/profile`
2. **Navbar**: User dropdown → Profile
3. **Dashboard**: Admin Dashboard → Profile tab (if available)

## 🚨 Troubleshooting

### **Common Issues**
1. **Profile not loading**: Check authentication status
2. **Save not working**: Verify backend server is running
3. **Role not showing**: Ensure user role is set in database
4. **Access denied**: Verify user has proper role permissions

### **Error Messages**
- **"Profile updated successfully!"** - ✅ Save successful
- **"Failed to update profile"** - ❌ API error
- **"Error updating profile"** - ❌ Network/connection error

## 📞 Support

If you encounter any issues with the profile section:

1. **Check console** for error messages
2. **Verify authentication** status
3. **Ensure backend** server is running
4. **Check user role** in database
5. **Clear browser cache** if needed

---

## ✅ Summary

The profile section is now **fully accessible** through:

1. **🆕 Dedicated Profile Page** (`/profile`) - **Recommended**
2. **📊 Dashboard Profile Tabs** - Integrated access
3. **🔗 Navbar Profile Link** - Quick access

**All users can now easily manage their profile information with a beautiful, responsive interface! 🎉**
