// chat.js
const express = require('express');
const { ChatMessage } = require('../models');
const { auth } = require('../middleware/auth');
const router = express.Router();

router.get('/history', auth, async (req, res) => {
  try {
    const messages = await ChatMessage.find({
      $or: [
        { sender: req.user._id },
        { receiver: req.user._id }
      ]
    }).populate('sender receiver').sort({ createdAt: -1 });
    res.json(messages);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;