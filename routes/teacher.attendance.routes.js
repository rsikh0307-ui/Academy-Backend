const router = require("express").Router();
const ctrl = require("../controllers/teacher.attendance.controller");
const { verifyToken } = require("../middleware/auth.middleware");

/*
  POST /api/teacher/attendance
  Teacher only (JWT required)
*/
router.post("/", verifyToken, ctrl.markTeacherAttendance);

module.exports = router;