const mongoose = require("mongoose");

const testimonialSchema = new mongoose.Schema({
  name: String,
  role: String, // Parent / Student
  message: String,
  approved: { type: Boolean, default: false },
});

module.exports = mongoose.model("Testimonial", testimonialSchema);