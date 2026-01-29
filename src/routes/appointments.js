const express = require('express');
const { Appointment, Doctor } = require('../models');
const { auth } = require('../middleware/auth');

const router = express.Router();

// Book appointment
router.post('/', auth, async (req, res) => {
  try {
    const { doctorId, date, time, reason } = req.body;
    
    const appointment = new Appointment({
      patient: req.user._id,
      doctor: doctorId,
      date,
      time,
      reason
    });
    
    await appointment.save();
    await appointment.populate('doctor patient');
    
    res.status(201).json(appointment);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Get user appointments
router.get('/', auth, async (req, res) => {
  try {
    const query = req.user.role === 'patient' 
      ? { patient: req.user._id }
      : { doctor: req.user._id };
      
    const appointments = await Appointment.find(query)
      .populate('patient doctor')
      .sort({ date: -1 });
      
    res.json(appointments);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Update appointment status
router.patch('/:id/status', auth, async (req, res) => {
  try {
    const { status } = req.body;
    const appointment = await Appointment.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    ).populate('patient doctor');
    
    res.json(appointment);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

module.exports = router;