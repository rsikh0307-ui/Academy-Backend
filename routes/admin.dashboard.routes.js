const express = require("express");
const router = express.Router();
const dashboard = require("../controllers/admin.dashboard.controller");
const { verifyToken, adminOnly } = require("../middleware/auth.middleware");

/* DASHBOARD ANALYTICS */
router.get("/fees", verifyToken, adminOnly, dashboard.feeSummary);
router.get("/courses", verifyToken, adminOnly, dashboard.courseSummary);
router.get("/attendance", verifyToken, adminOnly, dashboard.attendanceSummary);
router.get("/students", verifyToken, adminOnly, dashboard.studentSummary);
router.get("/teachers", verifyToken, adminOnly, dashboard.teacherSummary);

module.exports = router;