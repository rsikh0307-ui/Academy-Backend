const router = require("express").Router();
const ctrl = require("../controllers/liveClassAttendance.controller");
const { verifyToken } = require("../middleware/auth.middleware");

/*
  POST /api/live-classes/enter
*/
router.post("/enter", verifyToken, ctrl.enterClass);

module.exports = router;