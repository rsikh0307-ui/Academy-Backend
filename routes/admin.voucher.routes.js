const router = require("express").Router();
const ctrl = require("../controllers/admin.voucher.controller");
const { verifyToken } = require("../middleware/auth.middleware");

router.get("/", verifyToken, ctrl.getAllVouchers);
router.get("/:id", verifyToken, ctrl.getVoucherDetail);
router.put("/:id/paid", verifyToken, ctrl.markVoucherPaid);

module.exports = router;