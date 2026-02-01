const express = require("express");
const router = express.Router();
const ctrl = require("../controllers/student.voucher.controller");
const { verifyToken } = require("../middleware/auth.middleware");

router.get("/vouchers", verifyToken, ctrl.myVouchers);

module.exports = router;
