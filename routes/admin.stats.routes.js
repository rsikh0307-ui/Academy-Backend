const express = require("express");
const router = express.Router();

const Admission = require("../models/Admission");
const Testimonial = require("../models/Testimonial");
const SiteStat = require("../models/SiteStat");

router.get("/dashboard-stats", async (req, res) => {
  try {
    const totalAdmissions = await Admission.countDocuments();
    const pendingAdmissions = await Admission.countDocuments({ status: "pending" });

    const approvedTestimonials = await Testimonial.countDocuments({
      approved: true,
    });

    const visitorsDoc = await SiteStat.findOne({ name: "visitors" });
    const totalVisitors = visitorsDoc ? visitorsDoc.value : 0;

    res.json({
      totalAdmissions,
      pendingAdmissions,
      approvedTestimonials,
      totalVisitors,
    });
  } catch (err) {
    res.status(500).json({ message: "Dashboard stats error" });
  }
});

module.exports = router;