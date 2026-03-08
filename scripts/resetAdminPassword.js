const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
require("dotenv").config();
const Admin = require("../models/Admin");

mongoose
  .connect(process.env.MONGO_URI)
  .then(async () => {
    const email = "admin@almustafa.com";
    const newPassword = "371924";

    const admin = await Admin.findOne({ email });
    if (!admin) {
      console.log("❌ Admin not found");
      process.exit();
    }

    const hashedPassword = await bcrypt.hash(newPassword, 10);

    admin.password = hashedPassword;
    await admin.save();

    console.log("✅ Admin password reset successful");
    console.log("📧 Email:", email);
    console.log("🔑 New Password:", newPassword);

    process.exit();
  })
  .catch((err) => {
    console.error("❌ Error:", err);
    process.exit(1);
  });