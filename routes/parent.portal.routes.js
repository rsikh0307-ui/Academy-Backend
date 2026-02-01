const router = require("express").Router();
const ctrl = require("../controllers/parent.portal.controller");
const { verifyToken } = require("../middleware/auth.middleware");

/*
  PARENT PORTAL ROUTES
*/
router.get("/children", verifyToken, ctrl.childProfile);
router.get("/attendance/:student_id/summary", verifyToken, ctrl.attendanceSummary);
router.get("/attendance/:student_id/history", verifyToken, ctrl.attendanceHistory);
router.get("/fees/:student_id", verifyToken, ctrl.feeStatus);
router.get("/timetable/:student_id", verifyToken, ctrl.classTimetable);

module.exports = router;