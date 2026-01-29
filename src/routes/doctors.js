// doctors.js
const express = require('express');
const { Doctor, Department } = require('../models');
const { auth } = require('../middleware/auth');
const router = express.Router();

router.get('/', async (req, res) => {
  try {
    const doctors = await Doctor.find({ isAvailable: true })
      .populate('user department');
    res.json(doctors);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

module.exports = router;