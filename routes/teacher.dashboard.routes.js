const router = require("express").Router();
const ctrl = require("../controllers/teacher.dashboard.controller");
const { verifyToken } = require("../middleware/auth.middleware");

/*
  TEACHER DASHBOARD ROUTES
*/
router.get("/today-classes", verifyToken, ctrl.todayClasses);
router.get("/alerts", verifyToken, ctrl.teacherAlerts);

module.exports = router;
