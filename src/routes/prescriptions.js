// prescriptions.js
const express = require('express');
const { Prescription } = require('../models');
const { auth } = require('../middleware/auth');
const router = express.Router();

router.get('/', auth, async (req, res) => {
  try {
    const prescriptions = await Prescription.find({ patient: req.user._id });
    res.json(prescriptions);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;