const express = require("express");
const router = express.Router();

const parent = require("../controllers/parent.controller");
const { verifyToken } = require("../middleware/auth.middleware");

router.get("/fees", verifyToken, parent.viewFees);

module.exports = router;