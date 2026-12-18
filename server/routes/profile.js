const express = require('express');
const Profile = require('../models/Profile');

const router = express.Router();

router.get('/health', (req, res) => res.json({ ok: true }));

// Public: fetch the portfolio
router.get('/profile', async (req, res) => {
  try {
    const profile = await Profile.findOne().lean();
    if (!profile) return res.status(404).json({ message: 'No profile found. Run: npm run seed' });
    res.json(profile);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Update (replace fields with your own data later). Protect this before deploying publicly!
router.put('/profile', async (req, res) => {
  try {
    const profile = await Profile.findOneAndUpdate({}, req.body, { new: true, upsert: true });
    res.json(profile);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

module.exports = router;
