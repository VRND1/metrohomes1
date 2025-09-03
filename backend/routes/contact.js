const express = require('express');
const router = express.Router();

// Contact form submission
router.post('/', async (req, res) => {
  try {
    const { name, email, subject, message } = req.body;

    // Validate required fields
    if (!name || !email || !subject || !message) {
      return res.status(400).json({
        error: 'All fields are required'
      });
    }

    // Here you would typically:
    // 1. Save to database
    // 2. Send email notification
    // 3. Send confirmation email

    // For now, just return success
    res.status(201).json({
      success: true,
      message: 'Contact form submitted successfully',
      data: {
        name,
        email,
        subject,
        message,
        submittedAt: new Date().toISOString()
      }
    });

  } catch (error) {
    res.status(500).json({
      error: 'Failed to submit contact form',
      message: error.message
    });
  }
});

// Get contact form submissions (admin only)
router.get('/', async (req, res) => {
  try {
    // This would typically require authentication
    // For now, return empty array
    res.json({
      success: true,
      submissions: []
    });
  } catch (error) {
    res.status(500).json({
      error: 'Failed to fetch contact submissions',
      message: error.message
    });
  }
});

module.exports = router;
