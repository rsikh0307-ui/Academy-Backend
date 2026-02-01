const mongoose = require("mongoose");

const admissionSchema = new mongoose.Schema({
  name: String,
  email: String,
  whatsapp: String,
  courseName: String,
  fee: Number,
  slip: String,
  status: {
    type: String,
    enum: ["pending", "approved", "rejected"],
    default: "pending",
  },
  adminNote: String,
}, { timestamps: true });

module.exports = mongoose.model("Admission", admissionSchema);