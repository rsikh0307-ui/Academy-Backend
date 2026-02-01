const router = require("express").Router();
const ctrl = require("../controllers/student.history.controller");
const { verifyToken } = require("../middleware/auth.middleware");

/*
  STUDENT CLASS HISTORY
*/
router.get("/", verifyToken, ctrl.classHistory);

module.exports = router;