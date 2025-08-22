const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/authMiddleware');

// @route   GET /api/users/me
// @desc    Get current logged in user's data
// @access  Private
router.get('/me', protect, (req, res) => {
  // The 'protect' middleware has already attached the user object to the request.
  res.json(req.user);
});

module.exports = router;
