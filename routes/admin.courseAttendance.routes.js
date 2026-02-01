const router = require("express").Router();
const ctrl = require("../controllers/admin.courseAttendance.controller");
const { verifyToken, adminOnly } = require("../middleware/auth.middleware");

/*
  GET /api/admin/attendance/course-wise
*/
router.get(
  "/course-wise",
  verifyToken,
  adminOnly,
  ctrl.courseWiseAttendance
);

module.exports = router;
