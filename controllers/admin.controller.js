const jwt = require("jsonwebtoken");
const Admission = require("../models/Admission.model");

/*
  ======================
  ADMIN LOGIN
  ======================
*/
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (
      email !== process.env.ADMIN_EMAIL ||
      password !== process.env.ADMIN_PASSWORD
    ) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    const token = jwt.sign(
      { role: "admin" },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    res.json({ token });
  } catch (err) {
    res.status(500).json({ message: "Login failed" });
  }
};

/*
  ======================
  ADMIN DASHBOARD STATS
  ======================
*/
exports.dashboardStats = async (req, res) => {
  try {
    const totalAdmissions = await Admission.countDocuments();
    const pendingAdmissions = await Admission.countDocuments({
      status: "pending",
    });
    const approvedAdmissions = await Admission.countDocuments({
      status: "approved",
    });

    res.json({
      admissions: {
        total: totalAdmissions,
        pending: pendingAdmissions,
        approved: approvedAdmissions,
      },
    });
  } catch (error) {
    console.error("Dashboard Stats Error:", error);
    res.status(500).json({
      message: "Failed to load dashboard stats",
    });
  }
};