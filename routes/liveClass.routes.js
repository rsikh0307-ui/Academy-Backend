const express = require("express");
const router = express.Router();

const liveClass = require("../controllers/liveClass.controller");
const { verifyToken, adminOnly } = require("../middleware/auth.middleware");

// ================= CREATE =================
router.post("/", verifyToken, adminOnly, liveClass.createLiveClass);

// ================= GET ALL =================
router.get("/", verifyToken, adminOnly, liveClass.getLiveClasses);

// ================= UPDATE =================
router.put("/:id", verifyToken, adminOnly, liveClass.updateLiveClass);

// ================= DELETE =================
router.delete("/:id", verifyToken, adminOnly, liveClass.deleteLiveClass);

module.exports = router;