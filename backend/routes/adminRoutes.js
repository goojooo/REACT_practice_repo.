const express = require('express');
const router = express.Router();
const Booking = require('../models/Booking');

const ADMIN_EMAIL = "admin@carwash.com";
const ADMIN_PASSWORD = "admin123";

// POST /api/admin/login
router.post('/login', (req, res) => {
  const { email, password } = req.body;

  if (email === ADMIN_EMAIL && password === ADMIN_PASSWORD) {
    return res.json({
      success: true,
      message: 'Login successful',
      adminId: 'admin001'
    });
  }

  return res.status(401).json({ success: false, message: 'Invalid credentials' });
});

// GET /api/admin/bookings
router.get('/bookings', async (req, res) => {
  const bookings = await Booking.find().populate('userId');
  res.json(bookings);
});

// DELETE /api/admin/bookings/:id
router.delete('/bookings/:id', async (req, res) => {
  try {
    await Booking.findByIdAndDelete(req.params.id);
    res.json({ message: "Booking deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Failed to delete booking" });
  }
});


module.exports = router;
