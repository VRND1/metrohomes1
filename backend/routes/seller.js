const express = require('express');
const router = express.Router();
const { authenticateUser, requireSeller } = require('../middleware/auth');
const User = require('../models/User');
const Property = require('../models/Property');

// Apply authentication and seller authorization to all routes
router.use(authenticateUser);
router.use(requireSellerOnly);

// Get seller's properties
router.get('/properties', async (req, res) => {
  try {
    const properties = await Property.find({ seller: req.user._id })
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      count: properties.length,
      properties
    });
  } catch (error) {
    console.error('Get properties error:', error);
    res.status(500).json({ 
      error: 'Failed to get properties',
      message: error.message 
    });
  }
});

// Create new property
router.post('/properties', async (req, res) => {
  try {
    const {
      title,
      description,
      price,
      location,
      propertyType,
      bedrooms,
      bathrooms,
      area,
      images
    } = req.body;

    const property = new Property({
      title,
      description,
      price,
      location,
      propertyType,
      bedrooms,
      bathrooms,
      area,
      images,
      seller: req.user._id,
      status: 'pending' // New properties need admin approval
    });

    await property.save();

    res.status(201).json({
      success: true,
      message: 'Property created successfully',
      property
    });
  } catch (error) {
    console.error('Create property error:', error);
    res.status(500).json({ 
      error: 'Failed to create property',
      message: error.message 
    });
  }
});

// Update property
router.put('/properties/:propertyId', async (req, res) => {
  try {
    const { propertyId } = req.params;
    const updateData = req.body;

    const property = await Property.findOneAndUpdate(
      { _id: propertyId, seller: req.user._id },
      updateData,
      { new: true, runValidators: true }
    );

    if (!property) {
      return res.status(404).json({ error: 'Property not found or access denied' });
    }

    res.json({
      success: true,
      message: 'Property updated successfully',
      property
    });
  } catch (error) {
    console.error('Update property error:', error);
    res.status(500).json({ 
      error: 'Failed to update property',
      message: error.message 
    });
  }
});

// Delete property
router.delete('/properties/:propertyId', async (req, res) => {
  try {
    const { propertyId } = req.params;

    const property = await Property.findOneAndDelete({
      _id: propertyId,
      seller: req.user._id
    });

    if (!property) {
      return res.status(404).json({ error: 'Property not found or access denied' });
    }

    res.json({
      success: true,
      message: 'Property deleted successfully'
    });
  } catch (error) {
    console.error('Delete property error:', error);
    res.status(500).json({ 
      error: 'Failed to delete property',
      message: error.message 
    });
  }
});

// Get property inquiries
router.get('/properties/:propertyId/inquiries', async (req, res) => {
  try {
    const { propertyId } = req.params;

    // Verify property belongs to seller
    const property = await Property.findOne({
      _id: propertyId,
      seller: req.user._id
    });

    if (!property) {
      return res.status(404).json({ error: 'Property not found or access denied' });
    }

    // This would typically come from an Inquiry model
    // For now, returning mock data
    const inquiries = [
      {
        id: 1,
        buyerName: 'John Doe',
        buyerEmail: 'john@example.com',
        buyerPhone: '+91 98765 43210',
        message: 'Interested in viewing this property',
        status: 'new',
        date: '2024-01-15'
      }
    ];

    res.json({
      success: true,
      inquiries
    });
  } catch (error) {
    console.error('Get inquiries error:', error);
    res.status(500).json({ 
      error: 'Failed to get inquiries',
      message: error.message 
    });
  }
});

// Get seller's dashboard statistics
router.get('/stats', async (req, res) => {
  try {
    const totalProperties = await Property.countDocuments({ seller: req.user._id });
    const activeProperties = await Property.countDocuments({ 
      seller: req.user._id, 
      status: 'approved' 
    });
    const pendingProperties = await Property.countDocuments({ 
      seller: req.user._id, 
      status: 'pending' 
    });

    // Get recent properties
    const recentProperties = await Property.find({ seller: req.user._id })
      .select('title price status createdAt')
      .sort({ createdAt: -1 })
      .limit(5);

    res.json({
      success: true,
      stats: {
        totalProperties,
        activeProperties,
        pendingProperties
      },
      recentProperties
    });
  } catch (error) {
    console.error('Get stats error:', error);
    res.status(500).json({ 
      error: 'Failed to get statistics',
      message: error.message 
    });
  }
});

// Get seller's profile
router.get('/profile', async (req, res) => {
  try {
    const user = await User.findById(req.user._id).select('-password');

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

// Update seller's profile
router.put('/profile', async (req, res) => {
  try {
    const { name, phone, companyName, licenseNumber, experience } = req.body;

    const user = await User.findById(req.user._id);
    if (name) user.name = name;
    if (phone) user.phone = phone;
    // Add seller-specific fields if needed

    await user.save();

    res.json({
      success: true,
      message: 'Profile updated successfully',
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        phone: user.phone,
        role: user.role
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

module.exports = router;
