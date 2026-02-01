const express = require("express");
const router = express.Router();

const payroll = require("../controllers/payroll.controller");
const { verifyToken, adminOnly } = require("../middleware/auth.middleware");

router.post("/pay", verifyToken, adminOnly, payroll.payTeacher);
router.get("/report", verifyToken, adminOnly, payroll.report);

module.exports = router;