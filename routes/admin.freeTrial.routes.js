const express = require("express");
const router = express.Router();
const FreeTrial = require("../models/FreeTrial");

router.get("/", async (req, res) => {
  try {
    const trials = await FreeTrial.find().sort({ createdAt: -1 });
    res.json(trials);
  } catch (err) {
    res.status(500).json({ message: "Error fetching free trials" });
  }
});

module.exports = router;