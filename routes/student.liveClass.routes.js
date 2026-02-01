const router = require("express").Router();
const ctrl = require("../controllers/student.liveClass.controller");
const { verifyToken } = require("../middleware/auth.middleware");

router.get("/:class_id/join", verifyToken, ctrl.joinLiveClass);

module.exports = router;