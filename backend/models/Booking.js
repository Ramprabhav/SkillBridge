const mongoose = require("mongoose");

const bookingSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: false,
    },
    worker: {
      id: { type: Number },
      name: { type: String, required: true },
      category: { type: String },
      experience: { type: String },
      location: { type: String },
      phone: { type: String },
    },
    name: {
      type: String,
      required: [true, "Customer name is required"],
      trim: true,
    },
    phone: {
      type: String,
      required: [true, "Customer phone is required"],
      trim: true,
    },
    address: {
      type: String,
      required: [true, "Service address is required"],
      trim: true,
    },
    date: {
      type: String,
      required: [true, "Booking date is required"],
    },
    problem: {
      type: String,
      default: "",
    },
    status: {
      type: String,
      enum: ["pending", "confirmed", "completed", "cancelled"],
      default: "pending",
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Booking", bookingSchema);
