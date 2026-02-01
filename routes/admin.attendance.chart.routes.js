const router = require("express").Router();
const ctrl = require("../controllers/admin.attendance.chart.controller");
const { verifyToken, adminOnly } = require("../middleware/auth.middleware");

/* ATTENDANCE CHART ROUTES */
router.get("/students/:classId", verifyToken, adminOnly, ctrl.studentAttendanceChart);
router.get("/teachers/:classId", verifyToken, adminOnly, ctrl.teacherAttendanceChart);
router.get("/percentage/:classId", verifyToken, adminOnly, ctrl.attendancePercentage);

module.exports = router;
