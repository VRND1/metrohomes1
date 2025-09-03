const express = require('express');
const router = express.Router();
const { verifyToken, getUserByFirebaseUid } = require('../config/firebase-admin');
const User = require('../models/User');

// Register user (create profile in MongoDB after Firebase signup)
router.post('/register', verifyToken, async (req, res) => {
  try {
    const { name, email, firebaseUid, role = 'buyer' } = req.body;
    const { uid } = req.user;

    // Check if user already exists in MongoDB
    const existingUser = await User.findOne({ 
      $or: [{ email }, { firebaseUid: uid }] 
    });

    if (existingUser) {
      return res.status(400).json({ 
        error: 'User already exists' 
      });
    }

    // Validate role
    if (!['buyer', 'seller', 'admin'].includes(role)) {
      return res.status(400).json({ 
        error: 'Invalid role. Must be buyer, seller, or admin' 
      });
    }

    // Create new user in MongoDB
    const user = new User({
      name: name || email.split('@')[0],
      email: email,
      firebaseUid: uid,
      role: role,
      isVerified: req.user.emailVerified
    });

    await user.save();

    res.status(201).json({
      success: true,
      message: 'User registered successfully',
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        isVerified: user.isVerified
      }
    });

  } catch (error) {
    console.error('Registration error:', error);
    res.status(500).json({ 
      error: 'Registration failed',
      message: error.message 
    });
  }
});

// Login user (verify token and get user profile)
router.post('/login', verifyToken, async (req, res) => {
  try {
    const { uid } = req.user;

    // Find user in MongoDB
    const user = await User.findOne({ firebaseUid: uid });

    if (!user) {
      return res.status(404).json({ 
        error: 'User profile not found. Please register first.' 
      });
    }

    // Update last login
    user.lastLogin = new Date();
    await user.save();

    res.json({
      success: true,
      message: 'Login successful',
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        isVerified: user.isVerified,
        avatar: user.avatar
      }
    });

  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ 
      error: 'Login failed',
      message: error.message 
    });
  }
});

// Get current user profile
router.get('/me', verifyToken, async (req, res) => {
  try {
    const { uid } = req.user;

    const user = await User.findOne({ firebaseUid: uid })
      .select('-password')
      .populate('favorites', 'title price location images');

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
    console.error('Get profile error:', error);
    res.status(500).json({ 
      error: 'Failed to get profile',
      message: error.message 
    });
  }
});

// Update user profile
router.put('/profile', verifyToken, async (req, res) => {
  try {
    const { uid } = req.user;
    const { name, phone } = req.body;

    const user = await User.findOne({ firebaseUid: uid });

    if (!user) {
      return res.status(404).json({ 
        error: 'User not found' 
      });
    }

    // Update fields
    if (name) user.name = name;
    if (phone) user.phone = phone;

    await user.save();

    res.json({
      success: true,
      message: 'Profile updated successfully',
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        phone: user.phone,
        role: user.role,
        avatar: user.avatar
      }
    });

  } catch (error) {
    console.error('Update profile error:', error);
    res.status(500).json({ 
      error: 'Failed to update profile',
      message: error.message 
    });
  }
});

// Logout (client-side handles Firebase logout, this is just for backend cleanup if needed)
router.post('/logout', verifyToken, async (req, res) => {
  try {
    // You can add any backend cleanup logic here
    // For now, just return success
    res.json({
      success: true,
      message: 'Logout successful'
    });

  } catch (error) {
    console.error('Logout error:', error);
    res.status(500).json({ 
      error: 'Logout failed',
      message: error.message 
    });
  }
});

module.exports = router;
