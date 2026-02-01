const express = require("express");
const router = express.Router();

const student = require("../controllers/student.portal.controller");
const { verifyToken } = require("../middleware/auth.middleware");

router.get("/dashboard", verifyToken, student.dashboard);

module.exports = router;