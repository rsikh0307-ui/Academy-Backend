const express = require("express");
const router = express.Router();
const analytics = require("../controllers/admin.analytics.controller");
const { verifyToken, adminOnly } = require("../middleware/auth.middleware");

router.get("/fees-status", verifyToken, adminOnly, analytics.paidVsPending);
router.get("/revenue", verifyToken, adminOnly, analytics.totalRevenue);

module.exports = router;