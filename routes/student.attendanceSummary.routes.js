const router = require("express").Router();
const ctrl = require("../controllers/student.attendanceSummary.controller");
const { verifyToken } = require("../middleware/auth.middleware");

/*
  STUDENT ATTENDANCE SUMMARY ROUTES
*/
router.get("/summary", verifyToken, ctrl.attendanceSummary);
router.get("/chart", verifyToken, ctrl.attendanceChart);

module.exports = router;