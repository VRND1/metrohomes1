# 🔐 Role-Based Access Control (RBAC) System

## Overview

Metro Homes now implements a comprehensive role-based access control system that provides different levels of access based on user roles: **Admin**, **Seller**, and **Buyer**.

## 🎯 User Roles & Permissions

### 👑 Admin (Full Access)
**Capabilities:**
- ✅ **User Management**: View, edit, delete, and change roles of all users
- ✅ **Property Management**: View, approve, reject, and delete all properties
- ✅ **System Analytics**: Access to comprehensive dashboard statistics
- ✅ **Content Moderation**: Moderate all content and user activities
- ✅ **System Settings**: Configure platform settings and policies

**Accessible Routes:**
- `/admin-dashboard` - Full administrative dashboard
- `/api/admin/*` - All admin-specific API endpoints

### 🏠 Seller (Restricted Access)
**Capabilities:**
- ✅ **Property Management**: Create, edit, and delete their own properties
- ✅ **Inquiry Management**: View and respond to property inquiries
- ✅ **Analytics**: View performance metrics for their properties
- ✅ **Profile Management**: Update their seller profile

**Restrictions:**
- ❌ Cannot browse other sellers' properties
- ❌ Cannot access other users' data
- ❌ Cannot approve/reject properties
- ❌ Cannot manage system settings
- ❌ Cannot view all properties in the system
- ❌ Cannot access buyer features

**Accessible Routes:**
- `/seller-dashboard` - Seller-specific dashboard
- `/api/seller/*` - Seller-specific API endpoints

### 🏘️ Buyer (Full Access to Browse & Interact)
**Capabilities:**
- ✅ **Property Browsing**: Search and view ALL approved properties
- ✅ **Advanced Search**: Filter by price, location, property type
- ✅ **Favorites**: Save and manage favorite properties
- ✅ **Inquiries**: Send inquiries to property sellers
- ✅ **Search History**: View and manage search history
- ✅ **Profile Management**: Update their buyer profile
- ✅ **Property Details**: View detailed property information
- ✅ **Seller Contact**: Contact property sellers directly

**Restrictions:**
- ❌ Cannot create or manage properties
- ❌ Cannot access admin features
- ❌ Cannot view other users' personal data

**Accessible Routes:**
- `/buyer-dashboard` - Buyer-specific dashboard
- `/api/buyer/*` - Buyer-specific API endpoints

## 🛠️ Technical Implementation

### Backend Structure

#### 1. User Model (`backend/models/User.js`)
```javascript
role: {
  type: String,
  enum: ['buyer', 'seller', 'admin'],
  default: 'buyer'
}
```

#### 2. Authentication Middleware (`backend/middleware/auth.js`)
- `authenticateUser`: Verifies Firebase token and gets user from MongoDB
- `authorizeRoles`: Role-based authorization middleware
- `requireAdmin`: Admin-only access
- `requireSeller`: Seller and admin access
- `requireBuyer`: Buyer and admin access

#### 3. Role-Specific Routes
- **Admin Routes** (`backend/routes/admin.js`): Full system access
- **Seller Routes** (`backend/routes/seller.js`): Property management
- **Buyer Routes** (`backend/routes/buyer.js`): Property browsing and favorites

### Frontend Structure

#### 1. AuthContext (`src/contexts/AuthContext.jsx`)
- Manages user authentication state
- Stores user role information
- Provides role-based utilities

#### 2. ProtectedRoute (`src/components/ProtectedRoute.jsx`)
- Route-level access control
- Redirects users based on their role
- Prevents unauthorized access

#### 3. Role-Based Navigation (`src/components/RoleBasedNav.jsx`)
- Dynamic navigation based on user role
- Quick access to role-specific dashboards
- User profile and sign-out functionality

## 🔧 API Endpoints

### Admin Endpoints (`/api/admin/*`)
```
GET    /api/admin/users              # Get all users
PUT    /api/admin/users/:id/role     # Update user role
DELETE /api/admin/users/:id          # Delete user
GET    /api/admin/properties         # Get all properties
PUT    /api/admin/properties/:id/status  # Approve/reject property
DELETE /api/admin/properties/:id     # Delete property
GET    /api/admin/stats              # Get system statistics
```

### Seller Endpoints (`/api/seller/*`)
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

### Buyer Endpoints (`/api/buyer/*`)
```
GET    /api/buyer/favorites          # Get favorite properties
POST   /api/buyer/favorites/:id      # Add to favorites
DELETE /api/buyer/favorites/:id      # Remove from favorites
GET    /api/buyer/inquiries          # Get buyer's inquiries
POST   /api/buyer/inquiries          # Send inquiry
GET    /api/buyer/search-history     # Get search history
POST   /api/buyer/saved-searches     # Save search criteria
GET    /api/buyer/profile            # Get buyer profile
PUT    /api/buyer/profile            # Update buyer profile
GET    /api/buyer/properties         # Browse all approved properties
GET    /api/buyer/properties/:id     # Get property details
GET    /api/buyer/stats              # Get buyer statistics
```

## 🚀 Usage Examples

### 1. Protecting Routes
```jsx
// Admin-only route
<Route path="/admin-dashboard" element={
  <ProtectedRoute allowedRoles={['admin']}>
    <AdminDashboard />
  </ProtectedRoute>
} />

// Seller-only route
<Route path="/seller-dashboard" element={
  <ProtectedRoute allowedRoles={['seller']}>
    <SellerDashboard />
  </ProtectedRoute>
} />
```

### 2. Role-Based Navigation
```jsx
import RoleBasedNav from './components/RoleBasedNav';

// In your component
<RoleBasedNav />
```

### 3. Role Selection During Registration
```jsx
import RoleSelection from './components/RoleSelection';

const [selectedRole, setSelectedRole] = useState('buyer');

<RoleSelection 
  selectedRole={selectedRole}
  onRoleSelect={setSelectedRole}
/>
```

### 4. Backend Role Authorization
```javascript
// Admin-only endpoint
router.get('/admin/users', authenticateUser, requireAdmin, async (req, res) => {
  // Only admins can access this
});

// Seller endpoint (sellers and admins can access)
router.get('/seller/properties', authenticateUser, requireSeller, async (req, res) => {
  // Sellers and admins can access this
});
```

## 🔒 Security Features

### 1. Token-Based Authentication
- Firebase ID tokens for authentication
- Automatic token verification on all protected routes
- Secure token storage and transmission

### 2. Role Validation
- Server-side role validation on all endpoints
- Client-side role checking for UI rendering
- Automatic role-based redirects

### 3. Data Isolation
- Users can only access their own data
- Sellers can only manage their own properties
- Buyers can only access public property data

### 4. Error Handling
- Proper error messages for unauthorized access
- Graceful fallbacks for missing permissions
- Secure error responses

## 📱 User Experience

### 1. Seamless Role Selection
- Intuitive role selection during registration
- Clear explanation of each role's capabilities
- Visual feedback for selected roles

### 2. Dynamic Navigation
- Role-specific navigation menus
- Quick access to relevant features
- Consistent user experience across roles

### 3. Automatic Redirects
- Users are automatically redirected to their appropriate dashboard
- Unauthorized access attempts are handled gracefully
- Clear feedback for access restrictions

## 🧪 Testing

### 1. Role Testing
```javascript
// Test admin access
const adminResponse = await fetch('/api/admin/users', {
  headers: { 'Authorization': `Bearer ${adminToken}` }
});

// Test seller access
const sellerResponse = await fetch('/api/seller/properties', {
  headers: { 'Authorization': `Bearer ${sellerToken}` }
});
```

### 2. Access Control Testing
- Verify that users cannot access unauthorized routes
- Test role-based redirects
- Validate data isolation between users

## 🔄 Future Enhancements

### 1. Advanced Permissions
- Granular permission system
- Custom role creation
- Permission inheritance

### 2. Audit Logging
- Track user actions
- Monitor access patterns
- Security event logging

### 3. Multi-Tenant Support
- Organization-based roles
- Team management
- Hierarchical permissions

---

## 📞 Support

For questions or issues with the role-based access control system:

1. Check the console logs for error messages
2. Verify user roles in the database
3. Ensure proper token authentication
4. Review the API endpoint documentation

**Your Metro Homes platform now has enterprise-grade role-based access control! 🎉**
