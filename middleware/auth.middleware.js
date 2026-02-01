const jwt = require("jsonwebtoken");

/*
  ======================
  VERIFY TOKEN
  ======================
*/
exports.verifyToken = (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ message: "No token provided" });
  }

  const token = authHeader.split(" ")[1];

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    next();
  } catch (err) {
    return res.status(401).json({ message: "Invalid token" });
  }
};

/*
  ======================
  ADMIN ACCESS
  ======================
*/
exports.adminOnly = (req, res, next) => {
  if (!["admin", "super_admin"].includes(req.user.role)) {
    return res.status(403).json({ message: "Admin access only" });
  }
  next();
};

/*
  ======================
  SUPER ADMIN ONLY
  ======================
*/
exports.superAdminOnly = (req, res, next) => {
  if (req.user.role !== "super_admin") {
    return res.status(403).json({ message: "Super admin only" });
  }
  next();
};