router.post("/login", async (req, res) => {
  console.log("LOGIN BODY:", req.body); // 👈 ADD THIS

  const { email, password } = req.body;

  const admin = await Admin.findOne({ email });
  console.log("ADMIN FOUND:", !!admin); // 👈 ADD THIS

  if (!admin) {
    return res.status(401).json({ message: "Invalid admin credentials" });
  }

  const match = await admin.comparePassword(password);
  console.log("PASSWORD MATCH:", match); // 👈 ADD THIS

  if (!match) {
    return res.status(401).json({ message: "Invalid admin credentials" });
  }

  const token = jwt.sign(
    { id: admin._id, role: "admin" },
    process.env.JWT_SECRET,
    { expiresIn: "1d" }
  );

  res.json({ token });
});