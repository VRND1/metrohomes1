# 🏘️ Buyer & Seller Dashboards - Limited Access Guide

## 🎯 **Overview**

The Buyer and Seller dashboards provide **role-specific access** with appropriate limitations based on user roles. Buyers have enhanced browsing capabilities while Sellers have restricted access focused on their own properties.

## 🚀 **How to Access Dashboards**

### **Prerequisites:**
1. **User Account**: Must have correct role assigned (`buyer` or `seller`)
2. **Authentication**: Must be logged in
3. **Servers**: Both frontend and backend must be running

### **Access Methods:**

#### **Method 1: Navbar Dropdown**
1. **Login** with your credentials
2. **Click** on your name in the top-right navbar
3. **Select** your role-specific dashboard:
   - **Buyers**: "Buyer Dashboard"
   - **Sellers**: "Seller Dashboard"

#### **Method 2: Direct URLs**
- **Buyer Dashboard**: `http://localhost:3000/buyer-dashboard`
- **Seller Dashboard**: `http://localhost:3000/seller-dashboard`

## 🔐 **Security Features**

### **Role Verification**
- ✅ **Automatic Role Check**: Only users with correct role can access
- ✅ **Access Denial**: Wrong role users are redirected to homepage
- ✅ **Session Management**: Secure authentication required

### **Protected Routes**
- ✅ **Frontend Protection**: React Router with role-based access
- ✅ **Backend Protection**: API endpoints with role-specific middleware
- ✅ **Token Validation**: Firebase authentication tokens verified

---

## 🏘️ **Buyer Dashboard (Enhanced Access)**

### **🎯 Buyer Access Level: Enhanced (No Limits)**
Buyers have **full access to browse and interact** with properties, with no restrictions on viewing available listings.

### **📊 Buyer Dashboard Features**

#### **🏠 Overview Tab**
**Comprehensive buyer activity overview:**
- **👀 Properties Viewed**: 45 properties viewed
- **❤️ Favorites Count**: 12 saved properties
- **🔍 Saved Searches**: 5 search criteria saved
- **📧 Inquiries Sent**: 8 inquiries sent
- **🏘️ Total Available**: 1,250 properties to browse

#### **❤️ Favorites Tab**
**Manage saved properties:**
- ✅ **View Favorites**: All saved properties
- ✅ **Remove Favorites**: Unsave properties
- ✅ **Property Details**: View full property information
- ✅ **Contact Seller**: Direct communication

#### **🔍 Saved Searches Tab**
**Manage search criteria:**
- ✅ **View Searches**: All saved search criteria
- ✅ **Edit Searches**: Modify search parameters
- ✅ **Delete Searches**: Remove unwanted searches
- ✅ **Quick Search**: Execute saved searches

#### **📧 Inquiries Tab**
**Track property inquiries:**
- ✅ **View Inquiries**: All sent inquiries
- ✅ **Inquiry Status**: Track response status
- ✅ **Message History**: View conversation history
- ✅ **Follow Up**: Send additional messages

#### **🔍 Browse Properties Tab** (ENHANCED ACCESS)
**Full property browsing capabilities:**
- ✅ **View ALL Properties**: Access to all approved properties
- ✅ **Advanced Search**: Filter by price, location, type
- ✅ **Property Details**: Full property information
- ✅ **Contact Sellers**: Direct seller communication
- ✅ **Save to Favorites**: Add properties to favorites
- ✅ **Send Inquiries**: Contact sellers directly

#### **👤 Profile Tab**
**Manage buyer profile:**
- ✅ **Basic Information**: Name, email, phone
- ✅ **Buyer Preferences**: Preferred location, budget range
- ✅ **Profile Updates**: Edit personal information
- ✅ **Preferences**: Set search preferences

### **🔧 Buyer API Endpoints**
```
GET    /api/buyer/favorites          # Get favorite properties
POST   /api/buyer/favorites/:id      # Add to favorites
DELETE /api/buyer/favorites/:id      # Remove from favorites
GET    /api/buyer/inquiries          # Get buyer's inquiries
POST   /api/buyer/inquiries          # Send inquiry
GET    /api/buyer/search-history     # Get search history
POST   /api/buyer/saved-searches     # Save search criteria
GET    /api/buyer/properties         # Browse all properties
GET    /api/buyer/profile            # Get buyer profile
PUT    /api/buyer/profile            # Update buyer profile
```

---

## 🏠 **Seller Dashboard (Restricted Access)**

### **🎯 Seller Access Level: Restricted (Limited)**
Sellers have **restricted access** focused only on their own properties and inquiries, with no ability to browse other properties.

### **📊 Seller Dashboard Features**

#### **🏠 Overview Tab**
**Seller-specific activity overview:**
- **🏘️ Total Properties**: 8 properties listed
- **✅ Active Listings**: 6 currently active
- **👀 Total Views**: 1,247 property views
- **📧 Total Inquiries**: 23 inquiries received
- **💰 Monthly Revenue**: $45,000 generated
- **⚠️ Pending Approvals**: 2 awaiting admin review

#### **🏘️ My Properties Tab**
**Manage own properties only:**
- ✅ **View My Properties**: Only seller's own listings
- ✅ **Add New Property**: Create new listings
- ✅ **Edit Properties**: Modify existing listings
- ✅ **Delete Properties**: Remove listings
- ✅ **Property Status**: Track approval status
- ✅ **View Analytics**: Property performance metrics

#### **📧 Inquiries Tab**
**Manage property inquiries:**
- ✅ **View Inquiries**: Only for seller's properties
- ✅ **Respond to Inquiries**: Reply to buyer messages
- ✅ **Inquiry Status**: Track conversation status
- ✅ **Priority Management**: Handle high-priority inquiries

#### **📊 Analytics Tab**
**Property performance analytics:**
- ✅ **Property Views**: View count analytics
- ✅ **Inquiry Analytics**: Inquiry trends
- ✅ **Performance Metrics**: Property performance data
- ✅ **Revenue Tracking**: Earnings analytics

#### **👤 Profile Tab**
**Manage seller profile:**
- ✅ **Basic Information**: Name, email, phone
- ✅ **Professional Info**: Company name, license number
- ✅ **Experience**: Years of experience
- ✅ **Profile Updates**: Edit professional information

### **🔧 Seller API Endpoints**
```
GET    /api/seller/properties        # Get seller's properties
POST   /api/seller/properties        # Create new property
PUT    /api/seller/properties/:id    # Update property
DELETE /api/seller/properties/:id    # Delete property
GET    /api/seller/properties/:id/inquiries  # Get property inquiries
GET    /api/seller/stats             # Get seller statistics
GET    /api/seller/profile           # Get seller profile
PUT    /api/seller/profile           # Update seller profile
```

---

## 🔒 **Access Restrictions by Role**

### **🏘️ Buyer Restrictions:**
- ❌ **Cannot create properties**: No property listing capability
- ❌ **Cannot manage other users**: No user administration
- ❌ **Cannot approve properties**: No admin functions
- ❌ **Cannot access seller features**: No seller-specific functions

### **🏠 Seller Restrictions:**
- ❌ **Cannot browse other properties**: Limited to own listings
- ❌ **Cannot access buyer features**: No property browsing
- ❌ **Cannot manage users**: No user administration
- ❌ **Cannot approve properties**: No admin functions
- ❌ **Cannot view all properties**: Only own properties visible

### **👑 Admin vs Role Access:**

| Feature | Admin | Buyer | Seller |
|---------|-------|-------|--------|
| **View All Users** | ✅ | ❌ | ❌ |
| **View All Properties** | ✅ | ✅ | ❌ |
| **Create Properties** | ✅ | ❌ | ✅ |
| **Approve Properties** | ✅ | ❌ | ❌ |
| **Manage Users** | ✅ | ❌ | ❌ |
| **System Settings** | ✅ | ❌ | ❌ |
| **Browse Properties** | ✅ | ✅ | ❌ |
| **Send Inquiries** | ✅ | ✅ | ❌ |
| **View Analytics** | ✅ | Limited | Limited |

---

## 🎨 **User Interface Features**

### **Modern Design:**
- ✅ **Responsive Layout**: Works on all devices
- ✅ **Role-Specific Design**: Tailored for each role
- ✅ **Intuitive Navigation**: Easy-to-use sidebar
- ✅ **Real-time Updates**: Live data and statistics

### **Interactive Elements:**
- ✅ **Hover Effects**: Enhanced user experience
- ✅ **Loading States**: Smooth transitions
- ✅ **Error Handling**: User-friendly error messages
- ✅ **Success Feedback**: Confirmation messages

## 📱 **Mobile Responsiveness**

### **Mobile Features:**
- ✅ **Responsive Grid**: Adapts to screen size
- ✅ **Touch-Friendly**: Optimized for touch devices
- ✅ **Collapsible Sidebar**: Mobile-optimized navigation
- ✅ **Readable Text**: Proper font sizes for mobile

---

## 🚨 **Troubleshooting**

### **Common Issues:**

#### **"Access Denied" Error**
- **Cause**: User role doesn't match dashboard access
- **Solution**: Check user role in database

#### **Dashboard Not Loading**
- **Cause**: Backend server not running
- **Solution**: Start backend server with `npm start`

#### **Features Not Working**
- **Cause**: API endpoints not responding
- **Solution**: Check backend server status

### **Debug Steps:**
1. **Check Console**: Open browser developer tools (F12)
2. **Check Network**: Look for failed API requests
3. **Verify Authentication**: Ensure user is logged in
4. **Check User Role**: Verify correct role is assigned

---

## 🎯 **Quick Start Guide**

### **For Buyers:**
1. **Login** with buyer credentials
2. **Navigate** to Buyer Dashboard via navbar
3. **Browse Properties** to find your dream home
4. **Save Favorites** for later review
5. **Send Inquiries** to contact sellers
6. **Manage Profile** with your preferences

### **For Sellers:**
1. **Login** with seller credentials
2. **Navigate** to Seller Dashboard via navbar
3. **Manage Properties** - add, edit, delete listings
4. **Respond to Inquiries** from potential buyers
5. **View Analytics** for property performance
6. **Update Profile** with professional information

---

## ✅ **Success Indicators**

### **Buyer Dashboard:**
✅ **Buyer role assigned**: User has buyer privileges  
✅ **Dashboard accessible**: Can access buyer dashboard  
✅ **Browse properties**: Can view all available properties  
✅ **Save favorites**: Can save properties to favorites  
✅ **Send inquiries**: Can contact sellers  
✅ **Mobile responsive**: Works on all devices  

### **Seller Dashboard:**
✅ **Seller role assigned**: User has seller privileges  
✅ **Dashboard accessible**: Can access seller dashboard  
✅ **Manage properties**: Can create/edit own properties  
✅ **View inquiries**: Can see property inquiries  
✅ **Analytics working**: Can view performance metrics  
✅ **Mobile responsive**: Works on all devices  

---

## 🎉 **Limited Access Confirmed**

### **Buyer Dashboard: Enhanced Access**
- **🔍 Full Property Browsing**: Access to all approved properties
- **❤️ Favorites Management**: Save and manage favorite properties
- **📧 Inquiry System**: Contact sellers directly
- **🔍 Advanced Search**: Filter and search capabilities
- **👤 Profile Management**: Update buyer preferences

### **Seller Dashboard: Restricted Access**
- **🏘️ Own Properties Only**: Manage only their own listings
- **📧 Property Inquiries**: Handle inquiries for their properties
- **📊 Performance Analytics**: View property performance
- **👤 Professional Profile**: Manage seller information
- **❌ No Property Browsing**: Cannot view other properties

**Both dashboards now provide appropriate role-based access with proper restrictions! 🎯**
