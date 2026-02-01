const PublicLead = require("../models/PublicLead.model");

exports.registerEmail = async (req, res) => {
  try {
    const { email } = req.body;

    if (!email) {
      return res.status(400).json({
        message: "Email is required",
      });
    }

    const existing = await PublicLead.findOne({ email });

    if (existing) {
      return res.status(200).json({
        message: "Email already registered",
      });
    }

    await PublicLead.create({ email });

    res.status(201).json({
      message: "Email registered successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: "Server error",
    });
  }
};
