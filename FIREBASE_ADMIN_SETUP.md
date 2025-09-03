# 🔥 Firebase Admin SDK Setup Guide

## Overview
This guide will help you set up Firebase Admin SDK for your Node.js backend to verify Firebase ID tokens.

## Step 1: Get Firebase Service Account Key

1. **Go to [Firebase Console](https://console.firebase.google.com/)**
2. **Select your project**: `metro-homes-19aa9`
3. **Go to Project Settings** (gear icon)
4. **Click "Service Accounts" tab**
5. **Click "Generate New Private Key"**
6. **Download the JSON file**

## Step 2: Update Firebase Admin Configuration

1. **Open the downloaded JSON file**
2. **Copy the contents**
3. **Update `backend/config/firebase-admin.js`**:

```javascript
const serviceAccount = {
  "type": "service_account",
  "project_id": "metro-homes-19aa9",
  "private_key_id": "YOUR_ACTUAL_PRIVATE_KEY_ID",
  "private_key": "-----BEGIN PRIVATE KEY-----\nYOUR_ACTUAL_PRIVATE_KEY\n-----END PRIVATE KEY-----\n",
  "client_email": "firebase-adminsdk-xxxxx@metro-homes-19aa9.iam.gserviceaccount.com",
  "client_id": "YOUR_ACTUAL_CLIENT_ID",
  "auth_uri": "https://accounts.google.com/o/oauth2/auth",
  "token_uri": "https://oauth2.googleapis.com/token",
  "auth_provider_x509_cert_url": "https://www.googleapis.com/oauth2/v1/certs",
  "client_x509_cert_url": "https://www.googleapis.com/robot/v1/metadata/x509/firebase-adminsdk-xxxxx%40metro-homes-19aa9.iam.gserviceaccount.com"
};
```

## Step 3: Install Backend Dependencies

```bash
cd backend
npm install
```

## Step 4: Set Up MongoDB

### Option A: Local MongoDB
1. **Install MongoDB** on your system
2. **Start MongoDB service**
3. **Update `backend/config.env`**:
   ```
   MONGODB_URI=mongodb://localhost:27017/metro-homes
   ```

### Option B: MongoDB Atlas (Cloud)
1. **Go to [MongoDB Atlas](https://www.mongodb.com/atlas)**
2. **Create a free cluster**
3. **Get your connection string**
4. **Update `backend/config.env`**:
   ```
   MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/metro-homes
   ```

## Step 5: Start the Backend

```bash
# Start backend only
npm run server

# Start both frontend and backend
npm run dev
```

## Step 6: Test the Integration

1. **Go to**: `http://localhost:3000/auth-demo`
2. **Sign up** with a new account
3. **Check browser console** for Firebase ID tokens
4. **Check backend console** for token verification logs
5. **Test protected route** button

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register user (requires Firebase token)
- `POST /api/auth/login` - Login user (requires Firebase token)
- `GET /api/auth/me` - Get current user profile
- `PUT /api/auth/profile` - Update user profile

### Protected Routes
- `GET /api/protected` - Test protected route
- `GET /api/protected/dashboard` - User dashboard

### Properties
- `GET /api/properties` - Get all properties
- `POST /api/properties` - Create property (protected)
- `GET /api/properties/:id` - Get single property
- `PUT /api/properties/:id` - Update property (protected)
- `DELETE /api/properties/:id` - Delete property (protected)

## How It Works

1. **Frontend**: User signs up/logs in with Firebase
2. **Firebase**: Returns ID token
3. **Frontend**: Sends token to backend in Authorization header
4. **Backend**: Verifies token with Firebase Admin SDK
5. **Backend**: Creates/updates user profile in MongoDB
6. **Backend**: Returns user data to frontend

## Security Features

- ✅ **Firebase ID Token Verification**
- ✅ **Rate Limiting**
- ✅ **CORS Protection**
- ✅ **Helmet Security Headers**
- ✅ **Input Validation**
- ✅ **Error Handling**

## Troubleshooting

### Common Issues

1. **"Invalid token" error**
   - Check Firebase service account configuration
   - Ensure token is being sent correctly

2. **MongoDB connection error**
   - Check MongoDB is running
   - Verify connection string

3. **CORS error**
   - Check frontend URL in backend config
   - Ensure CORS is properly configured

### Debug Mode

Enable debug logging:
```javascript
// In backend/config/firebase-admin.js
console.log('Token verification:', decodedToken);
```

## Next Steps

1. **Add more protected routes**
2. **Implement file uploads**
3. **Add email notifications**
4. **Create admin dashboard**
5. **Add property search/filtering**

---

**Your Firebase + Node.js backend is now ready! 🚀**
