const express = require('express');
const router = express.Router();
const { verifyToken } = require('../config/firebase-admin');
const Property = require('../models/Property');

// Get all properties with filters
router.get('/', async (req, res) => {
  try {
    const {
      type,
      status,
      minPrice,
      maxPrice,
      city,
      state,
      bedrooms,
      bathrooms,
      minArea,
      maxArea,
      isFeatured,
      limit = 20,
      page = 1,
      sortBy = 'createdAt',
      sortOrder = 'desc'
    } = req.query;

    // Build filter object
    const filters = { isActive: true };
    
    if (type) filters.type = type;
    if (status) filters.status = status;
    if (city) filters['location.city'] = new RegExp(city, 'i');
    if (state) filters['location.state'] = new RegExp(state, 'i');
    if (bedrooms) filters['features.bedrooms'] = { $gte: parseInt(bedrooms) };
    if (bathrooms) filters['features.bathrooms'] = { $gte: parseInt(bathrooms) };
    if (isFeatured) filters.isFeatured = isFeatured === 'true';

    // Price range filter
    if (minPrice || maxPrice) {
      filters.price = {};
      if (minPrice) filters.price.$gte = parseInt(minPrice);
      if (maxPrice) filters.price.$lte = parseInt(maxPrice);
    }

    // Area range filter
    if (minArea || maxArea) {
      filters['features.area'] = {};
      if (minArea) filters['features.area'].$gte = parseInt(minArea);
      if (maxArea) filters['features.area'].$lte = parseInt(maxArea);
    }

    // Build sort object
    const sort = {};
    sort[sortBy] = sortOrder === 'desc' ? -1 : 1;

    // Calculate pagination
    const skip = (parseInt(page) - 1) * parseInt(limit);

    const properties = await Property.find(filters)
      .populate('agent', 'name email phone')
      .populate('owner', 'name email')
      .sort(sort)
      .limit(parseInt(limit))
      .skip(skip);

    const total = await Property.countDocuments(filters);

    res.json({
      success: true,
      count: properties.length,
      total,
      page: parseInt(page),
      totalPages: Math.ceil(total / parseInt(limit)),
      properties
    });
  } catch (error) {
    res.status(500).json({
      error: 'Failed to fetch properties',
      message: error.message
    });
  }
});

// Search properties with advanced filters
router.get('/search', async (req, res) => {
  try {
    const {
      keyword,
      location,
      propertyType,
      priceRange,
      areaRange,
      facingDirection,
      sortBy,
      limit = 20,
      page = 1
    } = req.query;

    // Build search query
    let searchQuery = { isActive: true };

    // Keyword search
    if (keyword) {
      searchQuery.$or = [
        { title: { $regex: keyword, $options: 'i' } },
        { description: { $regex: keyword, $options: 'i' } },
        { 'location.city': { $regex: keyword, $options: 'i' } },
        { 'location.state': { $regex: keyword, $options: 'i' } },
        { 'location.address': { $regex: keyword, $options: 'i' } }
      ];
    }

    // Location filter
    if (location) {
      const locationParts = location.split(' > ');
      if (locationParts.length >= 1) {
        searchQuery['location.state'] = new RegExp(locationParts[0], 'i');
      }
      if (locationParts.length >= 2) {
        searchQuery['location.city'] = new RegExp(locationParts[1], 'i');
      }
      if (locationParts.length >= 3) {
        searchQuery['location.address'] = new RegExp(locationParts[2], 'i');
      }
    }

    // Property type filter
    if (propertyType) {
      searchQuery.type = new RegExp(propertyType, 'i');
    }

    // Price range filter
    if (priceRange) {
      const priceRanges = {
        'Under ₹50 Lakhs': { $lt: 5000000 },
        '₹50 Lakhs - ₹1 Crore': { $gte: 5000000, $lt: 10000000 },
        '₹1 Crore - ₹2 Crores': { $gte: 10000000, $lt: 20000000 },
        '₹2 Crores - ₹5 Crores': { $gte: 20000000, $lt: 50000000 },
        '₹5 Crores - ₹10 Crores': { $gte: 50000000, $lt: 100000000 },
        '₹10 Crores+': { $gte: 100000000 }
      };
      
      if (priceRanges[priceRange]) {
        searchQuery.price = priceRanges[priceRange];
      }
    }

    // Area range filter
    if (areaRange) {
      const areaRanges = {
        '0 – 100 sq.yards': { $lte: 100 },
        '100 – 150 sq.yards': { $gt: 100, $lte: 150 },
        '150 – 250 sq.yards': { $gt: 150, $lte: 250 },
        '250 – 500 sq.yards': { $gt: 250, $lte: 500 },
        '500 – 1000 sq.yards': { $gt: 500, $lte: 1000 },
        '1000 – 2000 sq.yards': { $gt: 1000, $lte: 2000 },
        '2000 – 5000 sq.yards': { $gt: 2000, $lte: 5000 },
        '5000+ sq.yards': { $gt: 5000 }
      };
      
      if (areaRanges[areaRange]) {
        searchQuery['features.area'] = areaRanges[areaRange];
      }
    }

    // Build sort object
    const sort = {};
    if (sortBy) {
      switch (sortBy) {
        case 'Price: Low to High':
          sort.price = 1;
          break;
        case 'Price: High to Low':
          sort.price = -1;
          break;
        case 'Area: Low to High':
          sort['features.area'] = 1;
          break;
        case 'Area: High to Low':
          sort['features.area'] = -1;
          break;
        case 'Newest First':
          sort.createdAt = -1;
          break;
        case 'Oldest First':
          sort.createdAt = 1;
          break;
        default:
          sort.createdAt = -1;
      }
    } else {
      sort.createdAt = -1;
    }

    // Calculate pagination
    const skip = (parseInt(page) - 1) * parseInt(limit);

    const properties = await Property.find(searchQuery)
      .populate('agent', 'name email phone')
      .populate('owner', 'name email')
      .sort(sort)
      .limit(parseInt(limit))
      .skip(skip);

    const total = await Property.countDocuments(searchQuery);

    res.json({
      success: true,
      count: properties.length,
      total,
      page: parseInt(page),
      totalPages: Math.ceil(total / parseInt(limit)),
      properties
    });
  } catch (error) {
    res.status(500).json({
      error: 'Failed to search properties',
      message: error.message
    });
  }
});

// Get single property
router.get('/:id', async (req, res) => {
  try {
    const property = await Property.findById(req.params.id)
      .populate('agent', 'name email phone')
      .populate('owner', 'name email');

    if (!property) {
      return res.status(404).json({
        error: 'Property not found'
      });
    }

    // Increment views
    property.views += 1;
    await property.save();

    res.json({
      success: true,
      property
    });
  } catch (error) {
    res.status(500).json({
      error: 'Failed to fetch property',
      message: error.message
    });
  }
});

// Get properties by user (for sellers/agents)
router.get('/my-properties', verifyToken, async (req, res) => {
  try {
    const properties = await Property.find({
      $or: [
        { owner: req.user.uid },
        { agent: req.user.uid }
      ]
    })
    .populate('agent', 'name email phone')
    .populate('owner', 'name email')
    .sort({ createdAt: -1 });

    res.json({
      success: true,
      count: properties.length,
      properties
    });
  } catch (error) {
    res.status(500).json({
      error: 'Failed to fetch user properties',
      message: error.message
    });
  }
});

// Get favorite properties
router.get('/favorites', verifyToken, async (req, res) => {
  try {
    const properties = await Property.find({
      favorites: req.user.uid,
      isActive: true
    })
    .populate('agent', 'name email phone')
    .populate('owner', 'name email')
    .sort({ createdAt: -1 });

    res.json({
      success: true,
      count: properties.length,
      properties
    });
  } catch (error) {
    res.status(500).json({
      error: 'Failed to fetch favorite properties',
      message: error.message
    });
  }
});

// Get featured properties
router.get('/featured', async (req, res) => {
  try {
    const properties = await Property.find({
      isFeatured: true,
      isActive: true
    })
    .populate('agent', 'name email phone')
    .populate('owner', 'name email')
    .sort({ createdAt: -1 })
    .limit(10);

    res.json({
      success: true,
      count: properties.length,
      properties
    });
  } catch (error) {
    res.status(500).json({
      error: 'Failed to fetch featured properties',
      message: error.message
    });
  }
});

// Get properties by type
router.get('/type/:type', async (req, res) => {
  try {
    const properties = await Property.find({
      type: req.params.type,
      isActive: true
    })
    .populate('agent', 'name email phone')
    .populate('owner', 'name email')
    .sort({ createdAt: -1 });

    res.json({
      success: true,
      count: properties.length,
      properties
    });
  } catch (error) {
    res.status(500).json({
      error: 'Failed to fetch properties by type',
      message: error.message
    });
  }
});

// Get properties by location
router.get('/location', async (req, res) => {
  try {
    const { city, state } = req.query;
    const locationQuery = { isActive: true };

    if (city) locationQuery['location.city'] = new RegExp(city, 'i');
    if (state) locationQuery['location.state'] = new RegExp(state, 'i');

    const properties = await Property.find(locationQuery)
      .populate('agent', 'name email phone')
      .populate('owner', 'name email')
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      count: properties.length,
      properties
    });
  } catch (error) {
    res.status(500).json({
      error: 'Failed to fetch properties by location',
      message: error.message
    });
  }
});

// Get property statistics
router.get('/stats', async (req, res) => {
  try {
    const stats = await Property.aggregate([
      { $match: { isActive: true } },
      {
        $group: {
          _id: null,
          totalProperties: { $sum: 1 },
          totalViews: { $sum: '$views' },
          avgPrice: { $avg: '$price' },
          minPrice: { $min: '$price' },
          maxPrice: { $max: '$price' },
          totalFavorites: { $sum: { $size: '$favorites' } }
        }
      }
    ]);

    const typeStats = await Property.aggregate([
      { $match: { isActive: true } },
      {
        $group: {
          _id: '$type',
          count: { $sum: 1 }
        }
      }
    ]);

    const locationStats = await Property.aggregate([
      { $match: { isActive: true } },
      {
        $group: {
          _id: '$location.city',
          count: { $sum: 1 }
        }
      },
      { $sort: { count: -1 } },
      { $limit: 10 }
    ]);

    res.json({
      success: true,
      stats: stats[0] || {},
      typeStats,
      locationStats
    });
  } catch (error) {
    res.status(500).json({
      error: 'Failed to fetch property statistics',
      message: error.message
    });
  }
});

// Create property (protected)
router.post('/', verifyToken, async (req, res) => {
  try {
    const property = new Property({
      ...req.body,
      agent: req.user.uid,
      owner: req.user.uid
    });

    await property.save();

    res.status(201).json({
      success: true,
      message: 'Property created successfully',
      property
    });
  } catch (error) {
    res.status(500).json({
      error: 'Failed to create property',
      message: error.message
    });
  }
});

// Update property (protected)
router.put('/:id', verifyToken, async (req, res) => {
  try {
    const property = await Property.findById(req.params.id);

    if (!property) {
      return res.status(404).json({
        error: 'Property not found'
      });
    }

    // Check if user is owner or agent
    if (property.owner.toString() !== req.user.uid && property.agent.toString() !== req.user.uid) {
      return res.status(403).json({
        error: 'Not authorized to update this property'
      });
    }

    const updatedProperty = await Property.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    res.json({
      success: true,
      message: 'Property updated successfully',
      property: updatedProperty
    });
  } catch (error) {
    res.status(500).json({
      error: 'Failed to update property',
      message: error.message
    });
  }
});

// Delete property (protected)
router.delete('/:id', verifyToken, async (req, res) => {
  try {
    const property = await Property.findById(req.params.id);

    if (!property) {
      return res.status(404).json({
        error: 'Property not found'
      });
    }

    // Check if user is owner
    if (property.owner.toString() !== req.user.uid) {
      return res.status(403).json({
        error: 'Not authorized to delete this property'
      });
    }

    await property.remove();

    res.json({
      success: true,
      message: 'Property deleted successfully'
    });
  } catch (error) {
    res.status(500).json({
      error: 'Failed to delete property',
      message: error.message
    });
  }
});

// Toggle favorite property (protected)
router.post('/:id/favorite', verifyToken, async (req, res) => {
  try {
    const property = await Property.findById(req.params.id);

    if (!property) {
      return res.status(404).json({
        error: 'Property not found'
      });
    }

    const isFavorited = property.favorites.includes(req.user.uid);

    if (isFavorited) {
      // Remove from favorites
      property.favorites = property.favorites.filter(
        id => id.toString() !== req.user.uid
      );
    } else {
      // Add to favorites
      property.favorites.push(req.user.uid);
    }

    await property.save();

    res.json({
      success: true,
      message: isFavorited ? 'Property removed from favorites' : 'Property added to favorites',
      isFavorited: !isFavorited
    });
  } catch (error) {
    res.status(500).json({
      error: 'Failed to toggle favorite',
      message: error.message
    });
  }
});

module.exports = router;
