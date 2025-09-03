# 🔧 Dashboard Access Troubleshooting Guide

## 🚨 **Problem**: Cannot See Admin, Seller, Buyer Dashboards

### **Quick Fix Steps:**

## **Step 1: Check Your Current User Role**

1. **Open Browser Developer Tools** (Press F12)
2. **Go to Console tab**
3. **Type this command and press Enter:**
   ```javascript
   console.log('Current user role:', localStorage.getItem('userRole') || 'No role found');
   ```

## **Step 2: Verify Authentication**

1. **Check if you're logged in:**
   ```javascript
   console.log('Current user:', localStorage.getItem('currentUser') || 'Not logged in');
   ```

## **Step 3: Manual Role Assignment (If Needed)**

If you don't see a role or have the wrong role, follow these steps:

### **Option A: Create a Test Admin User**

1. **Go to**: `http://localhost:3000/login`
2. **Login** with any credentials
3. **Open Console** (F12) and run:
   ```javascript
   localStorage.setItem('userRole', 'admin');
   console.log('Role set to admin');
   ```
4. **Refresh the page**
5. **Check navbar** - you should now see "Admin Dashboard"

### **Option B: Create a Test Buyer User**

1. **Go to**: `http://localhost:3000/login`
2. **Login** with any credentials
3. **Open Console** (F12) and run:
   ```javascript
   localStorage.setItem('userRole', 'buyer');
   console.log('Role set to buyer');
   ```
4. **Refresh the page**
5. **Check navbar** - you should now see "Buyer Dashboard"

### **Option C: Create a Test Seller User**

1. **Go to**: `http://localhost:3000/login`
2. **Login** with any credentials
3. **Open Console** (F12) and run:
   ```javascript
   localStorage.setItem('userRole', 'seller');
   console.log('Role set to seller');
   ```
4. **Refresh the page**
5. **Check navbar** - you should now see "Seller Dashboard"

## **Step 4: Test Each Dashboard**

### **Test Admin Dashboard:**
1. **Set role to admin** (Step 3, Option A)
2. **Click your name in navbar**
3. **Select "Admin Dashboard"**
4. **Should see**: Overview, Users, Properties, Analytics, System, Settings tabs

### **Test Buyer Dashboard:**
1. **Set role to buyer** (Step 3, Option B)
2. **Click your name in navbar**
3. **Select "Buyer Dashboard"**
4. **Should see**: Overview, Favorites, Saved Searches, Inquiries, Browse Properties, Profile tabs

### **Test Seller Dashboard:**
1. **Set role to seller** (Step 3, Option C)
2. **Click your name in navbar**
3. **Select "Seller Dashboard"**
4. **Should see**: Overview, My Properties, Inquiries, Analytics, Profile tabs

## **Step 5: Direct URL Access**

If navbar links don't work, try direct URLs:

- **Admin Dashboard**: `http://localhost:3000/admin-dashboard`
- **Buyer Dashboard**: `http://localhost:3000/buyer-dashboard`
- **Seller Dashboard**: `http://localhost:3000/seller-dashboard`

## **Step 6: Check Console for Errors**

1. **Open Console** (F12)
2. **Look for red error messages**
3. **Common errors and fixes:**

### **Error: "Access denied: User role is undefined"**
**Fix**: Set role manually (Step 3)

### **Error: "Cannot read property 'role' of null"**
**Fix**: Make sure you're logged in first

### **Error: "Network error"**
**Fix**: Make sure backend server is running on port 5000

## **Step 7: Verify Backend is Running**

1. **Open new tab**
2. **Go to**: `http://localhost:5000/api/health`
3. **Should see**: `{"status": "ok", "message": "Server is running"}`

If not working:
```bash
cd backend
npm start
```

## **Step 8: Database Role Assignment**

If you want to permanently fix this, you need to assign roles in the database:

### **For MongoDB:**
1. **Connect to your MongoDB database**
2. **Find your user document**
3. **Update the role field:**

```javascript
// For Admin
db.users.updateOne(
  { email: "your-email@example.com" },
  { $set: { role: "admin" } }
)

// For Buyer
db.users.updateOne(
  { email: "your-email@example.com" },
  { $set: { role: "buyer" } }
)

// For Seller
db.users.updateOne(
  { email: "your-email@example.com" },
  { $set: { role: "seller" } }
)
```

## **Step 9: Test All Dashboards**

After setting roles, test each dashboard:

### **Admin Dashboard Features:**
- ✅ Overview with system stats
- ✅ Users management
- ✅ Properties management
- ✅ Analytics with charts
- ✅ System monitoring
- ✅ Settings configuration

### **Buyer Dashboard Features:**
- ✅ Overview with buyer stats
- ✅ Favorites management
- ✅ Saved searches
- ✅ Inquiries tracking
- ✅ Browse all properties
- ✅ Profile management

### **Seller Dashboard Features:**
- ✅ Overview with seller stats
- ✅ My properties management
- ✅ Inquiries handling
- ✅ Analytics for own properties
- ✅ Professional profile
- ✅ Access notice (restricted access)

## **Step 10: Success Indicators**

✅ **Admin Dashboard**: Can access all system features  
✅ **Buyer Dashboard**: Can browse all properties  
✅ **Seller Dashboard**: Can manage own properties only  
✅ **Role Verification**: Each dashboard shows correct access  
✅ **No Console Errors**: Clean browser console  
✅ **Backend Running**: API endpoints responding  

## **🚨 Still Having Issues?**

If you're still having problems:

1. **Clear browser cache** (Ctrl + Shift + R)
2. **Try incognito/private mode**
3. **Check if both servers are running**
4. **Verify MongoDB connection**
5. **Check Firebase authentication**

## **📞 Quick Commands for Testing**

### **Set Admin Role:**
```javascript
localStorage.setItem('userRole', 'admin');
location.reload();
```

### **Set Buyer Role:**
```javascript
localStorage.setItem('userRole', 'buyer');
location.reload();
```

### **Set Seller Role:**
```javascript
localStorage.setItem('userRole', 'seller');
location.reload();
```

### **Check Current Role:**
```javascript
console.log('Current role:', localStorage.getItem('userRole'));
```

**Try these steps and let me know which step works or if you encounter any specific errors! 🎯**
