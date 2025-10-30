const express = require("express");
const router = express.Router();
const Booking = require("../models/Booking");

// Sample time slots
const allSlots = ["9:00 AM", "10:00 AM", "11:00 AM", "12:00 PM", "2:00 PM", "3:00 PM"];

// Get available slots
router.get("/slots", async (req, res) => {
  try {
    const date = req.query.date;
    if (!date) return res.status(400).json({ message: "Date is required." });

    const bookings = await Booking.find({ date });
    const bookedSlots = bookings.map((b) => b.time);
    const availableSlots = allSlots.filter((slot) => !bookedSlots.includes(slot));

    res.json({ availableSlots });
  } catch (error) {
    console.error("Error fetching slots:", error);
    res.status(500).json({ message: "Failed to load slots." });
  }
});

// Book a slot
router.post("/book", async (req, res) => {
  try {
    const { userId, vehicleType, date, time } = req.body;

    if (!userId || !vehicleType || !date || !time) {
      return res.status(400).json({ message: "All fields are required." });
    }

    const already = await Booking.findOne({ date, time });
    if (already) {
      return res.status(400).json({ message: "Slot already booked." });
    }

    const booking = new Booking({ userId, vehicleType, date, time });
    await booking.save();

    res.json({ message: "Slot booked successfully!" });
  } catch (error) {
    console.error("Booking error:", error);
    res.status(500).json({ message: "Booking failed. Try again." });
  }
});


// GET /api/booking/user/:userId
router.get("/user/:userId", async (req, res) => {
  const { userId } = req.params;
  try {
    const bookings = await Booking.find({ userId }).sort({ date: -1 });
    res.json({ bookings });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to fetch bookings" });
  }
});



// DELETE /api/booking/:id
router.delete("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const deleted = await Booking.findByIdAndDelete(id);
    if (!deleted) return res.status(404).json({ message: "Booking not found" });
    res.json({ message: "Booking cancelled successfully" });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

// GET /api/booking/user/:userId
router.get('/user/:userId', async (req, res) => {
  try {
    const userId = req.params.userId;
    const bookings = await Booking.find({ userId });
    res.json(bookings);
  } catch (err) {
    console.error("Failed to fetch user bookings:", err);
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;
