const mongoose = require("mongoose");

const FreeTrialSchema = new mongoose.Schema(
  {
    name: String,
    email: String,
    whatsapp: String,
    country: String,
    course: String,
    message: String,
  },
  { timestamps: true }
);

module.exports = mongoose.model("FreeTrial", FreeTrialSchema);