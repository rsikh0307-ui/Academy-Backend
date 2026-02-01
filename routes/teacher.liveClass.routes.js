const router = require("express").Router();
const ctrl = require("../controllers/teacher.liveClass.controller");
const { verifyToken } = require("../middleware/auth.middleware");

/*
  Teacher Live Class Page
*/
router.get("/:class_id/join", verifyToken, ctrl.joinLiveClass);
router.get("/:class_id/students", verifyToken, ctrl.classStudents);

module.exports = router;