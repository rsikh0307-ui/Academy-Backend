const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
require("dotenv").config();
const Admin = require("../models/Admin");

(async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    await Admin.deleteMany({});

    const hashed = await bcrypt.hash("123456", 10);

    await Admin.create({
      email: "admin@test.com",
      password: hashed,
    });

    console.log("✅ ADMIN FORCE CREATED");
    console.log("📧 email: admin@test.com");
    console.log("🔑 password: 123456");

    process.exit();
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
})();