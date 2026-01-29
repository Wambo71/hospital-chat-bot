// admin.js
const express = require('express');
const { auth, adminAuth } = require('../middleware/auth');
const { Doctor, Department, Appointment, User } = require('../models');
const router = express.Router();

router.get('/dashboard', auth, adminAuth, async (req, res) => {
  try {
    const stats = {
      totalPatients: await User.countDocuments({ role: 'patient' }),
      totalDoctors: await Doctor.countDocuments(),
      totalAppointments: await Appointment.countDocuments(),
      todayAppointments: await Appointment.countDocuments({
        date: { $gte: new Date().setHours(0,0,0,0) }
      })
    };
    res.json(stats);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;