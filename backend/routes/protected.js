const express = require('express');
const router = express.Router();
const { verifyToken } = require('../config/firebase-admin');
const User = require('../models/User');

// Protected route example
router.get('/', verifyToken, async (req, res) => {
  try {
    const { uid } = req.user;

    // Get user from MongoDB
    const user = await User.findOne({ firebaseUid: uid })
      .select('-password');

    res.json({
      success: true,
      message: 'Protected route accessed successfully',
      user: user || {
        uid: req.user.uid,
        email: req.user.email,
        name: req.user.name
      },
      timestamp: new Date().toISOString()
    });

  } catch (error) {
    console.error('Protected route error:', error);
    res.status(500).json({
      error: 'Failed to access protected route',
      message: error.message
    });
  }
});

// Get user dashboard data
router.get('/dashboard', verifyToken, async (req, res) => {
  try {
    const { uid } = req.user;

    const user = await User.findOne({ firebaseUid: uid })
      .populate('favorites', 'title price location images')
      .select('-password');

    if (!user) {
      return res.status(404).json({
        error: 'User not found'
      });
    }

    res.json({
      success: true,
      dashboard: {
        user: {
          id: user._id,
          name: user.name,
          email: user.email,
          role: user.role,
          avatar: user.avatar
        },
        favorites: user.favorites,
        stats: {
          totalFavorites: user.favorites.length,
          memberSince: user.createdAt
        }
      }
    });

  } catch (error) {
    console.error('Dashboard error:', error);
    res.status(500).json({
      error: 'Failed to get dashboard data',
      message: error.message
    });
  }
});

module.exports = router;
