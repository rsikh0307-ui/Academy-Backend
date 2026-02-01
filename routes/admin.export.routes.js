const router = require("express").Router();
const ctrl = require("../controllers/admin.export.controller");
const { verifyToken } = require("../middleware/auth.middleware");

/*
  EXPORT ROUTES (ADMIN)
*/
router.get("/attendance/pdf/:class_id", verifyToken, ctrl.exportAttendancePDF);
router.get("/vouchers/excel", verifyToken, ctrl.exportVouchersExcel);

module.exports = router;