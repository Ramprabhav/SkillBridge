const express = require("express");
const Booking = require("../models/Booking");
const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();

// @route   GET /api/booking
// @desc    Get all bookings (if user is authenticated, can filter by user; otherwise returns list)
// @access  Public or Protected
router.get("/", async (req, res) => {
  try {
    const bookings = await Booking.find().sort({ createdAt: -1 });
    return res.status(200).json(bookings);
  } catch (error) {
    return res.status(500).json({ message: "Error fetching bookings", error: error.message });
  }
});

// @route   POST /api/booking
// @desc    Create a new booking
// @access  Public (or with optional token if logged in)
router.post("/", async (req, res) => {
  try {
    const { worker, name, phone, address, date, problem } = req.body;

    if (!worker || !name || !phone || !address || !date) {
      return res.status(400).json({
        message: "Please provide worker, customer name, phone, address, and date",
      });
    }

    const newBooking = await Booking.create({
      worker,
      name,
      phone,
      address,
      date,
      problem: problem || "",
      status: "pending",
    });

    return res.status(201).json({
      message: "Booking created successfully",
      booking: newBooking,
    });
  } catch (error) {
    return res.status(500).json({ message: "Error creating booking", error: error.message });
  }
});

// @route   DELETE /api/booking/:id
// @desc    Delete a specific booking
// @access  Public / Protected
router.delete("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const deletedBooking = await Booking.findByIdAndDelete(id);

    if (!deletedBooking) {
      return res.status(404).json({ message: "Booking not found" });
    }

    return res.status(200).json({ message: "Booking deleted successfully" });
  } catch (error) {
    return res.status(500).json({ message: "Error deleting booking", error: error.message });
  }
});

// @route   DELETE /api/booking
// @desc    Clear all bookings (as supported in frontend MyBookings)
// @access  Public / Admin
router.delete("/", async (req, res) => {
  try {
    await Booking.deleteMany({});
    return res.status(200).json({ message: "All bookings cleared successfully" });
  } catch (error) {
    return res.status(500).json({ message: "Error clearing bookings", error: error.message });
  }
});

module.exports = router;
