// departments.js
const express = require('express');
const { Department } = require('../models');
const router = express.Router();

router.get('/', async (req, res) => {
  try {
    const departments = await Department.find({ isActive: true });
    res.json(departments);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;