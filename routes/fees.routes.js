const express = require("express");
const router = express.Router();

const fees = require("../controllers/fees.controller");
const { verifyToken, adminOnly } = require("../middleware/auth.middleware");

/*
  FEES & PAYMENTS (ADMIN ONLY)
*/

router.post("/assign", verifyToken, adminOnly, fees.assignFee);
router.post("/pay", verifyToken, adminOnly, fees.payFee);
router.get("/pending", verifyToken, adminOnly, fees.pendingFees);
router.get("/report", verifyToken, adminOnly, fees.monthlyReport);
router.post("/mark-paid", verifyToken, adminOnly, fees.markAsPaid);

module.exports = router;
