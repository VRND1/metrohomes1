const express = require('express');
const router = express.Router();
const { authenticateUser, requireBuyer } = require('../middleware/auth');
const User = require('../models/User');
const Property = require('../models/Property');

// Apply authentication and buyer authorization to all routes
router.use(authenticateUser);
router.use(requireBuyerOnly);

// Get buyer's favorite properties
router.get('/favorites', async (req, res) => {
  try {
    const user = await User.findById(req.user._id)
      .populate({
        path: 'favorites',
        populate: {
          path: 'seller',
          select: 'name email phone'
        }
      });

    res.json({
      success: true,
      favorites: user.favorites || []
    });
  } catch (error) {
    console.error('Get favorites error:', error);
    res.status(500).json({ 
      error: 'Failed to get favorites',
      message: error.message 
    });
  }
});

// Add property to favorites
router.post('/favorites/:propertyId', async (req, res) => {
  try {
    const { propertyId } = req.params;

    // Check if property exists
    const property = await Property.findById(propertyId);
    if (!property) {
      return res.status(404).json({ error: 'Property not found' });
    }

    // Check if already in favorites
    const user = await User.findById(req.user._id);
    if (user.favorites.includes(propertyId)) {
      return res.status(400).json({ error: 'Property already in favorites' });
    }

    // Add to favorites
    user.favorites.push(propertyId);
    await user.save();

    res.json({
      success: true,
      message: 'Property added to favorites'
    });
  } catch (error) {
    console.error('Add to favorites error:', error);
    res.status(500).json({ 
      error: 'Failed to add to favorites',
      message: error.message 
    });
  }
});

// Remove property from favorites
router.delete('/favorites/:propertyId', async (req, res) => {
  try {
    const { propertyId } = req.params;

    const user = await User.findById(req.user._id);
    user.favorites = user.favorites.filter(id => id.toString() !== propertyId);
    await user.save();

    res.json({
      success: true,
      message: 'Property removed from favorites'
    });
  } catch (error) {
    console.error('Remove from favorites error:', error);
    res.status(500).json({ 
      error: 'Failed to remove from favorites',
      message: error.message 
    });
  }
});

// Get buyer's inquiries
router.get('/inquiries', async (req, res) => {
  try {
    // This would typically come from an Inquiry model
    // For now, returning mock data
    const inquiries = [
      {
        id: 1,
        propertyTitle: 'Modern 3BHK Apartment',
        message: 'Interested in viewing this property',
        status: 'pending',
        date: '2024-01-15',
        agent: 'Sarah Wilson'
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

// Send inquiry for a property
router.post('/inquiries', async (req, res) => {
  try {
    const { propertyId, message } = req.body;

    // Check if property exists
    const property = await Property.findById(propertyId);
    if (!property) {
      return res.status(404).json({ error: 'Property not found' });
    }

    // This would typically save to an Inquiry model
    // For now, just return success
    res.json({
      success: true,
      message: 'Inquiry sent successfully'
    });
  } catch (error) {
    console.error('Send inquiry error:', error);
    res.status(500).json({ 
      error: 'Failed to send inquiry',
      message: error.message 
    });
  }
});

// Get buyer's search history
router.get('/search-history', async (req, res) => {
  try {
    // This would typically come from a SearchHistory model
    // For now, returning mock data
    const searchHistory = [
      {
        id: 1,
        criteria: '3 bedrooms, Gachibowli, 2-3 Cr',
        date: '2024-01-15',
        results: 12
      }
    ];

    res.json({
      success: true,
      searchHistory
    });
  } catch (error) {
    console.error('Get search history error:', error);
    res.status(500).json({ 
      error: 'Failed to get search history',
      message: error.message 
    });
  }
});

// Save search criteria
router.post('/saved-searches', async (req, res) => {
  try {
    const { name, criteria } = req.body;

    // This would typically save to a SavedSearch model
    // For now, just return success
    res.json({
      success: true,
      message: 'Search saved successfully'
    });
  } catch (error) {
    console.error('Save search error:', error);
    res.status(500).json({ 
      error: 'Failed to save search',
      message: error.message 
    });
  }
});

// Get buyer's profile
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

// Update buyer's profile
router.put('/profile', async (req, res) => {
  try {
    const { name, phone, preferences } = req.body;

    const user = await User.findById(req.user._id);
    if (name) user.name = name;
    if (phone) user.phone = phone;
    // Add preferences field if needed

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

// Get all properties (buyers can browse all properties)
router.get('/properties', async (req, res) => {
  try {
    const { page = 1, limit = 10, search, minPrice, maxPrice, location, propertyType } = req.query;
    
    let query = { status: 'approved' }; // Only show approved properties
    
    // Add search filters
    if (search) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
        { location: { $regex: search, $options: 'i' } }
      ];
    }
    
    if (minPrice || maxPrice) {
      query.price = {};
      if (minPrice) query.price.$gte = parseInt(minPrice);
      if (maxPrice) query.price.$lte = parseInt(maxPrice);
    }
    
    if (location) {
      query.location = { $regex: location, $options: 'i' };
    }
    
    if (propertyType) {
      query.propertyType = propertyType;
    }

    const properties = await Property.find(query)
      .populate('seller', 'name email phone')
      .sort({ createdAt: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit);

    const total = await Property.countDocuments(query);

    res.json({
      success: true,
      properties,
      totalPages: Math.ceil(total / limit),
      currentPage: page,
      total
    });
  } catch (error) {
    console.error('Get properties error:', error);
    res.status(500).json({ 
      error: 'Failed to get properties',
      message: error.message 
    });
  }
});

// Get property details
router.get('/properties/:propertyId', async (req, res) => {
  try {
    const { propertyId } = req.params;

    const property = await Property.findById(propertyId)
      .populate('seller', 'name email phone');

    if (!property) {
      return res.status(404).json({ error: 'Property not found' });
    }

    res.json({
      success: true,
      property
    });
  } catch (error) {
    console.error('Get property error:', error);
    res.status(500).json({ 
      error: 'Failed to get property',
      message: error.message 
    });
  }
});

// Get buyer's dashboard statistics
router.get('/stats', async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    const favoritesCount = user.favorites.length;
    
    // Get properties viewed (this would typically come from a view history model)
    const propertiesViewed = 45; // Mock data
    
    // Get total properties available
    const totalProperties = await Property.countDocuments({ status: 'approved' });

    res.json({
      success: true,
      stats: {
        favoritesCount,
        propertiesViewed,
        totalProperties
      }
    });
  } catch (error) {
    console.error('Get stats error:', error);
    res.status(500).json({ 
      error: 'Failed to get statistics',
      message: error.message 
    });
  }
});

module.exports = router;
