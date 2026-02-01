const router = require("express").Router();
const ctrl = require("../controllers/student.timetable.controller");
const { verifyToken } = require("../middleware/auth.middleware");

/*
  Student Timetable
*/
router.get("/", verifyToken, ctrl.studentTimetable);

module.exports = router;