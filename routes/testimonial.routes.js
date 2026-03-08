const express = require("express");
const router = express.Router();
const Testimonial = require("../models/Testimonial");

// ADMIN: get all testimonials
router.get("/", async (req, res) => {
  const approved = await Testimonial.find({ approved: true }).sort({ _id: -1 });
  const pending = await Testimonial.find({ approved: false }).sort({ _id: -1 });

  res.json({ approved, pending });
});

// PUBLIC: submit testimonial
router.post("/", async (req, res) => {
  const { name, role, message } = req.body;
  await Testimonial.create({ name, role, message });
  res.json({ success: true });
});

// ADMIN: approve testimonial
router.patch("/:id/approve", async (req, res) => {
  await Testimonial.findByIdAndUpdate(req.params.id, { approved: true });
  res.json({ success: true });
});

module.exports = router;