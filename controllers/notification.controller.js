const db = require("../config/db");

/* =====================================================
   GET MY NOTIFICATIONS
===================================================== */
exports.getMyNotifications = async (req, res) => {
  try {
    const userId = req.user.id;

    const [rows] = await db.promise().query(
      `SELECT id, title, message, is_read, created_at
       FROM notifications
       WHERE user_id = ?
       ORDER BY created_at DESC`,
      [userId]
    );

    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Fetch notifications failed" });
  }
};

/* =====================================================
   MARK NOTIFICATION AS READ
===================================================== */
exports.markAsRead = async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.user.id;

    await db.promise().query(
      `UPDATE notifications
       SET is_read = 1
       WHERE id = ? AND user_id = ?`,
      [id, userId]
    );

    res.json({ message: "Notification marked as read" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Mark read failed" });
  }
};

/* =====================================================
   UNREAD COUNT (BELL BADGE)
===================================================== */
exports.unreadCount = async (req, res) => {
  try {
    const userId = req.user.id;

    const [[row]] = await db.promise().query(
      `SELECT COUNT(*) AS unread
       FROM notifications
       WHERE user_id = ? AND is_read = 0`,
      [userId]
    );

    res.json({ unread: row.unread });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Unread count failed" });
  }
};