const express = require('express');
const router = express.Router();
const { verifyToken } = require('../config/firebase-admin');
const User = require('../models/User');

// Get all users (admin only)
router.get('/', verifyToken, async (req, res) => {
  try {
    const user = await User.findOne({ firebaseUid: req.user.uid });
    
    if (!user || user.role !== 'admin') {
      return res.status(403).json({
        error: 'Access denied. Admin only.'
      });
    }

    const users = await User.find().select('-password');

    res.json({
      success: true,
      count: users.length,
      users
    });
  } catch (error) {
    res.status(500).json({
      error: 'Failed to fetch users',
      message: error.message
    });
  }
});

// Get user by ID
router.get('/:id', verifyToken, async (req, res) => {
  try {
    const user = await User.findById(req.params.id).select('-password');

    if (!user) {
      return res.status(404).json({
        error: 'User not found'
      });
    }

    res.json({
      success: true,
      user
    });
  } catch (error) {
    res.status(500).json({
      error: 'Failed to fetch user',
      message: error.message
    });
  }
});

// Update user role (admin only)
router.put('/:id/role', verifyToken, async (req, res) => {
  try {
    const adminUser = await User.findOne({ firebaseUid: req.user.uid });
    
    if (!adminUser || adminUser.role !== 'admin') {
      return res.status(403).json({
        error: 'Access denied. Admin only.'
      });
    }

    const { role } = req.body;

    if (!['user', 'agent', 'admin'].includes(role)) {
      return res.status(400).json({
        error: 'Invalid role'
      });
    }

    const user = await User.findByIdAndUpdate(
      req.params.id,
      { role },
      { new: true, runValidators: true }
    ).select('-password');

    if (!user) {
      return res.status(404).json({
        error: 'User not found'
      });
    }

    res.json({
      success: true,
      message: 'User role updated successfully',
      user
    });
  } catch (error) {
    res.status(500).json({
      error: 'Failed to update user role',
      message: error.message
    });
  }
});

module.exports = router;
