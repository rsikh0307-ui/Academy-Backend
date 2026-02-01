const router = require("express").Router();
const ctrl = require("../controllers/notification.controller");
const { verifyToken } = require("../middleware/auth.middleware");

/*
  NOTIFICATION ROUTES
*/
router.get("/", verifyToken, ctrl.getMyNotifications);
router.get("/unread-count", verifyToken, ctrl.unreadCount);
router.put("/:id/read", verifyToken, ctrl.markAsRead);

module.exports = router;