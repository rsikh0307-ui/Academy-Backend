const router = require("express").Router();
const ctrl = require("../controllers/parent.dashboard.controller");
const { verifyToken } = require("../middleware/auth.middleware");

/*
  PARENT DASHBOARD ROUTES
*/
router.get("/dashboard/:student_id/cards", verifyToken, ctrl.dashboardCards);
router.get("/dashboard/:student_id/charts", verifyToken, ctrl.dashboardCharts);

module.exports = router;