const router = require("express").Router();
const ctrl = require("../controllers/liveClass.controller");
const { verifyToken } = require("../middleware/auth.middleware");

router.post("/", verifyToken, ctrl.createLiveClass);
router.get("/", verifyToken, ctrl.getLiveClasses);

module.exports = router;
