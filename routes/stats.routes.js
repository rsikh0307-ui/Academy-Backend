const express = require("express");
const router = express.Router();

const Admission = require("../models/Admission");
const Teacher = require("../models/Teacher");
const SiteStat = require("../models/SiteStat");

/*
  GET /api/stats/live
  Returns live statistics for homepage
*/
router.get("/live", async (req, res) => {
  try {
    // Total students (from admissions)
    const students = await Admission.countDocuments();

    // Total teachers
    const teachers = await Teacher.countDocuments();

    // Unique countries
    const countries = await Admission.distinct("country");

    // Website visitors
    let visitors = await SiteStat.findOne({ name: "visitors" });
    if (!visitors) {
      visitors = await SiteStat.create({
        name: "visitors",
        value: 0,
      });
    }

    res.json({
      students,
      teachers,
      countries: countries.length,
      visitors: visitors.value,
    });
  } catch (error) {
    console.error("Stats error:", error);
    res.status(500).json({ error: "Failed to fetch live stats" });
  }
});

module.exports = router;