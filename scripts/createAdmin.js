const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
require("dotenv").config();
const Admin = require("../models/Admin");

mongoose
  .connect(process.env.MONGO_URI)
  .then(async () => {
    const email = "admin@almustafa.com";
    const plainPassword = "371924";

    const exists = await Admin.findOne({ email });
    if (exists) {
      console.log("❗ Admin already exists");
      process.exit();
    }

    // 🔐 PASSWORD HASH
    const hashedPassword = await bcrypt.hash(plainPassword, 10);

    await Admin.create({
      email,
      password: hashedPassword,
    });

    console.log("✅ Admin created successfully");
    console.log("📧 Email:", email);
    console.log("🔑 Password:", plainPassword);

    process.exit();
  })
  .catch((err) => {
    console.error("❌ Error:", err);
    process.exit(1);
  });