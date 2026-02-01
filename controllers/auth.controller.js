const db = require("../config/db");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

exports.signup = async (req, res) => {
  const { name, email, username, password, role } = req.body;

  if (!role) return res.status(400).json({ msg: "Role required" });

  const hashed = password ? await bcrypt.hash(password, 10) : null;

  db.query(
    "INSERT INTO auth_users (name,email,username,password,role) VALUES (?,?,?,?,?)",
    [name, email, username, hashed, role],
    (err) => {
      if (err) return res.status(500).json(err);
      res.json({ msg: "Signup success" });
    }
  );
};

exports.login = (req, res) => {
  const { email, username, password } = req.body;

  let query = email
    ? "SELECT * FROM auth_users WHERE email=?"
    : "SELECT * FROM auth_users WHERE username=?";

  db.query(query, [email || username], async (err, users) => {
    if (err || users.length === 0)
      return res.status(401).json({ msg: "User not found" });

    const user = users[0];

    if (user.password) {
      const ok = await bcrypt.compare(password, user.password);
      if (!ok) return res.status(401).json({ msg: "Invalid password" });
    }

    const token = jwt.sign(
      { id: user.id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    res.json({ token, role: user.role });
  });
};