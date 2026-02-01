const express = require("express");
const router = express.Router();
const receipt = require("../controllers/receipt.controller");
const { verifyToken } = require("../middleware/auth.middleware");

/*
  GET /api/receipts/:voucher_no
  Admin / Student / Parent (logged in)
*/
router.get("/:voucher_no", verifyToken, receipt.generateReceipt);

module.exports = router;
