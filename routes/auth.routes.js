const express = require("express");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const db = require("../config/db");

const router = express.Router();

/* =====================================================
   SIGNUP
===================================================== */
router.post("/signup", async (req, res) => {
  const { name, email, username, password, role } = req.body;

  if (!role) {
    return res.status(400).json({ message: "Role is required" });
  }

  try {
    /* ================= VISITOR ================= */
    if (role === "visitor") {
      if (!email) {
        return res.status(400).json({ message: "Email is required" });
      }

      const [existing] = await db
        .promise()
        .query("SELECT id FROM auth_users WHERE email = ?", [email]);

      if (existing.length > 0) {
        return res.status(400).json({ message: "Email already exists" });
      }

      await db
        .promise()
        .query(
          "INSERT INTO auth_users (name, email, role) VALUES (?, ?, ?)",
          [name || "Visitor", email, "visitor"]
        );

      return res.json({ message: "Visitor registered successfully" });
    }

    /* ========== STUDENT / TEACHER / ADMIN ========== */
    if (!username || !password) {
      return res
        .status(400)
        .json({ message: "Username & password required" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    await db
      .promise()
      .query(
        `INSERT INTO auth_users (name, email, username, password, role)
         VALUES (?, ?, ?, ?, ?)`,
        [name, email, username, hashedPassword, role]
      );

    res.json({ message: `${role} registered successfully` });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

/* =====================================================
   LOGIN
===================================================== */
router.post("/login", async (req, res) => {
  const { email, username, password } = req.body;

  try {
    let user;

    /* ================= VISITOR LOGIN ================= */
    if (email) {
      const [rows] = await db
        .promise()
        .query("SELECT * FROM auth_users WHERE email = ?", [email]);

      user = rows[0];
    }
    /* ================= USER LOGIN ================= */
    else {
      if (!username || !password) {
        return res
          .status(400)
          .json({ message: "Username & password required" });
      }

      const [rows] = await db
        .promise()
        .query("SELECT * FROM auth_users WHERE username = ?", [username]);

      user = rows[0];

      if (!user || !user.password) {
        return res.status(401).json({ message: "Invalid credentials" });
      }

      const isMatch = await bcrypt.compare(password, user.password);
      if (!isMatch) {
        return res.status(401).json({ message: "Invalid credentials" });
      }
    }

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    const token = jwt.sign(
      { id: user.id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    res.json({
      message: "Login successful",
      token,
      user: {
        id: user.id,
        role: user.role,
        email: user.email,
        username: user.username,
      },
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;