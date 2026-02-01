const mongoose = require("mongoose");

const publicLeadSchema = new mongoose.Schema(
  {
    email: {
      type: String,
      required: true,
      lowercase: true,
      trim: true,
      unique: true,
    },
    source: {
      type: String,
      default: "website",
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("PublicLead", publicLeadSchema);