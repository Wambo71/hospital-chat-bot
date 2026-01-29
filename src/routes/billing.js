// billing.js
const express = require('express');
const { Billing } = require('../models');
const { auth } = require('../middleware/auth');
const router = express.Router();

router.get('/', auth, async (req, res) => {
  try {
    const bills = await Billing.find({ patient: req.user._id });
    res.json(bills);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;