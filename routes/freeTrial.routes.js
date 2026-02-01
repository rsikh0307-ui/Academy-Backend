const express = require("express");
const router = express.Router();
const FreeTrial = require("../models/FreeTrial");

router.post("/", async (req, res) => {
  try {
    const trial = new FreeTrial(req.body);
    await trial.save();
    res.status(201).json({ message: "Free trial submitted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Error submitting free trial" });
  }
});

module.exports = router;