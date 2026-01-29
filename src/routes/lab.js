// lab.js
const express = require('express');
const { LabTest } = require('../models');
const { auth } = require('../middleware/auth');
const router = express.Router();

router.get('/', auth, async (req, res) => {
  try {
    const tests = await LabTest.find({ patient: req.user._id });
    res.json(tests);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;