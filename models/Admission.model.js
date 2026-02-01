const mongoose = require("mongoose");

const AdmissionSchema = new mongoose.Schema(
  {
    studentName: String,
    email: String,
    whatsapp: String,

    parentName: String,
    parentPhone: String,

    course: String,
    fee: Number,
    voucher: String,

    slip: String,

    status: {
      type: String,
      enum: ["pending", "approved", "rejected"],
      default: "pending",
    },

    adminNote: String,
  },
  { timestamps: true }
);

module.exports = mongoose.model("Admission", AdmissionSchema);