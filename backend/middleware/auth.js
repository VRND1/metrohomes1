const { verifyToken, getUserByFirebaseUid } = require('../config/firebase-admin');
const User = require('../models/User');

// Middleware to verify Firebase token and get user from MongoDB
const authenticateUser = async (req, res, next) => {
  try {
    // Verify Firebase token
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({ error: 'Access token required' });
    }

    const token = authHeader.split(' ')[1];
    const decodedToken = await verifyToken(token);
    
    // Get user from MongoDB
    const user = await User.findOne({ firebaseUid: decodedToken.uid });
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    req.user = user;
    next();
  } catch (error) {
    console.error('Authentication error:', error);
    res.status(401).json({ error: 'Invalid token' });
  }
};

// Role-based authorization middleware
const authorizeRoles = (...allowedRoles) => {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({ error: 'Authentication required' });
    }

    if (!allowedRoles.includes(req.user.role)) {
      return res.status(403).json({ 
        error: 'Access denied', 
        message: `Role '${req.user.role}' is not authorized to access this resource` 
      });
    }

    next();
  };
};

// Specific role middlewares
const requireAdmin = authorizeRoles('admin');
const requireSeller = authorizeRoles('seller', 'admin');
const requireBuyer = authorizeRoles('buyer', 'admin');
const requireAnyRole = authorizeRoles('buyer', 'seller', 'admin');

// New middleware for buyer-only access (no admin override)
const requireBuyerOnly = authorizeRoles('buyer');
const requireSellerOnly = authorizeRoles('seller');

module.exports = {
  authenticateUser,
  authorizeRoles,
  requireAdmin,
  requireSeller,
  requireBuyer,
  requireAnyRole,
  requireBuyerOnly,
  requireSellerOnly
};
