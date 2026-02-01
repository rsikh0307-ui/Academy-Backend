const express = require("express");
const router = express.Router();

const adminController = require("../controllers/admin.controller");
const {
  verifyToken,
  adminOnly,
} = require("../middleware/auth.middleware");

/*
  ======================
  ADMIN AUTH
  ======================
*/

/*
  POST /api/admin/login
*/
router.post("/login", adminController.login);

/*
  ======================
  ADMIN DASHBOARD
  ======================
*/

/*
  GET /api/admin/dashboard/stats
  (Admin Protected)
*/
router.get(
  "/dashboard/stats",
  verifyToken,
  adminOnly,
  adminController.dashboardStats
);

module.exports = router;