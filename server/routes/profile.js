
const express = require('express');
const Profile = require('../models/Profile');

const router = express.Router();

// Health check
router.get('/health', (req, res) => {
  res.json({ ok: true });
});

// Public portfolio data
router.get('/profile', async (req, res) => {
  try {
    const profile = await Profile.findOne().lean();

    if (!profile) {
      return res.status(404).json({
        message: 'No profile found. Run: npm run seed'
      });
    }

    res.json(profile);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
