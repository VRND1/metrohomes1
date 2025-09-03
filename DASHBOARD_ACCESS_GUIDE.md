# 🎯 Dashboard Access Guide - Metro Homes

## 🚀 **How to Access Your Dashboard**

### **Step 1: Start the Application**
1. **Backend Server**: Should be running on `http://localhost:5000`
2. **Frontend Server**: Should be running on `http://localhost:3000`

### **Step 2: Login to Your Account**
1. Go to `http://localhost:3000`
2. Click "Login" in the top-right corner
3. Enter your credentials
4. **Important**: Make sure your user account has the correct role assigned

### **Step 3: Access Your Dashboard**

#### **Method 1: Navbar Dropdown (Recommended)**
1. **Login** to your account
2. **Click** on your name/avatar in the top-right navbar
3. **Select** your role-specific dashboard from the dropdown:
   - **Admin**: "Admin Dashboard"
   - **Buyer**: "Buyer Dashboard" 
   - **Seller**: "Seller Dashboard"

#### **Method 2: Direct URLs**
- **Admin Dashboard**: `http://localhost:3000/admin-dashboard`
- **Buyer Dashboard**: `http://localhost:3000/buyer-dashboard`
- **Seller Dashboard**: `http://localhost:3000/seller-dashboard`

## 🔐 **Role-Based Access**

### **👑 Admin Users**
- **Can Access**: Admin Dashboard
- **Features**: User management, property approval, system analytics
- **Navbar Shows**: "Admin Dashboard" link

### **🏘️ Buyer Users**
- **Can Access**: Buyer Dashboard
- **Features**: Browse properties, save favorites, send inquiries
- **Navbar Shows**: "Buyer Dashboard" link

### **🏠 Seller Users**
- **Can Access**: Seller Dashboard
- **Features**: Manage properties, view inquiries, analytics
- **Navbar Shows**: "Seller Dashboard" link

## 🚨 **Troubleshooting**

### **If You Can't See Your Dashboard:**

#### **1. Check Your User Role**
- **Login** to your account
- **Check** the navbar - you should see your role-specific dashboard link
- **If not showing**: Your account might not have the correct role assigned

#### **2. Verify Backend is Running**
- **Check**: `http://localhost:5000/api/health`
- **Should return**: `{"status": "ok", "message": "Server is running"}`
- **If not working**: Start the backend server

#### **3. Check Frontend is Running**
- **Check**: `http://localhost:3000`
- **Should show**: Metro Homes homepage
- **If not working**: Start the frontend server

#### **4. Clear Browser Cache**
- **Press**: `Ctrl + F5` (Windows) or `Cmd + Shift + R` (Mac)
- **Or**: Clear browser cache and cookies

### **Common Issues:**

#### **"Access Denied" Error**
- **Cause**: User role doesn't match dashboard access
- **Solution**: Check your user role in the database

#### **"Page Not Found" Error**
- **Cause**: Route not properly configured
- **Solution**: Ensure both servers are running

#### **"Cannot Connect" Error**
- **Cause**: Backend server not running
- **Solution**: Start the backend server with `npm start` in the backend folder

## 📋 **Dashboard Features by Role**

### **Admin Dashboard (`/admin-dashboard`)**
- ✅ **User Management**: View, edit, delete users
- ✅ **Property Management**: Approve/reject properties
- ✅ **System Analytics**: View platform statistics
- ✅ **Content Moderation**: Moderate all content

### **Buyer Dashboard (`/buyer-dashboard`)**
- ✅ **Browse Properties**: View all available properties
- ✅ **Favorites**: Save and manage favorite properties
- ✅ **Inquiries**: Send and track property inquiries
- ✅ **Search History**: View recent searches
- ✅ **Profile Management**: Update buyer preferences

### **Seller Dashboard (`/seller-dashboard`)**
- ✅ **Property Management**: Create, edit, delete properties
- ✅ **Inquiry Management**: View and respond to inquiries
- ✅ **Analytics**: View property performance metrics
- ✅ **Profile Management**: Update seller information

## 🔧 **Server Commands**

### **Start Backend Server**
```bash
cd backend
npm start
```

### **Start Frontend Server**
```bash
npm start
```

### **Check Server Status**
- **Backend**: `http://localhost:5000/api/health`
- **Frontend**: `http://localhost:3000`

## 📞 **Support**

If you're still having issues:

1. **Check Console**: Open browser developer tools (F12) and check for errors
2. **Check Network**: Look for failed API requests
3. **Verify Authentication**: Ensure you're properly logged in
4. **Check User Role**: Verify your account has the correct role assigned

## ✅ **Quick Test**

1. **Start both servers**
2. **Login** with a test account
3. **Check navbar** - you should see your role-specific dashboard link
4. **Click the link** - you should be taken to your dashboard
5. **If successful** - you should see your dashboard with role-specific features

---

## 🎉 **Success Indicators**

✅ **Backend running**: `http://localhost:5000` responds  
✅ **Frontend running**: `http://localhost:3000` shows homepage  
✅ **User logged in**: Navbar shows your name  
✅ **Role assigned**: Navbar shows your dashboard link  
✅ **Dashboard accessible**: Clicking link takes you to dashboard  

**If all above are ✅, your dashboards should be working perfectly!**
