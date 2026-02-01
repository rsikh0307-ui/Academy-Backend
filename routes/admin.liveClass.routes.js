const router = require("express").Router();
const ctrl = require("../controllers/admin.liveClass.controller");
const { verifyToken, adminOnly } = require("../middleware/auth.middleware");

router.post("/", verifyToken, adminOnly, ctrl.createLiveClass);
router.get("/", verifyToken, adminOnly, ctrl.getAllLiveClasses);
router.put("/:id/end", verifyToken, adminOnly, ctrl.endLiveClass);

/* NEW: UPDATE DURATION */
router.put(
  "/:id/duration",
  verifyToken,
  adminOnly,
  ctrl.updateClassDuration
);

module.exports = router;
