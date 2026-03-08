const express = require("express");
const jwt = require("jsonwebtoken");
const Admin = require("../models/Admin");

const router = express.Router();

router.post("/login", async (req, res) => {
  try {
    console.log("➡️ LOGIN BODY:", req.body);

    const { email, password } = req.body;

    const admin = await Admin.findOne({ email });
    console.log("➡️ ADMIN FOUND:", admin ? "YES" : "NO");

    if (!admin) {
      return res.status(401).json({ message: "Invalid admin credentials" });
    }

    const match = await admin.comparePassword(password);
    console.log("➡️ PASSWORD MATCH:", match);

    if (!match) {
      return res.status(401).json({ message: "Invalid admin credentials" });
    }

    const token = jwt.sign(
      { id: admin._id, role: "admin" },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    res.json({ token });
  } catch (err) {
    console.error("❌ LOGIN ERROR:", err);
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;