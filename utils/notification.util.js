const db = require("../config/db");

/* =====================================================
   CREATE NOTIFICATION
===================================================== */
exports.createNotification = async (user_id, title, message) => {
  await db.promise().query(
    `INSERT INTO notifications (user_id, title, message)
     VALUES (?, ?, ?)`,
    [user_id, title, message]
  );
};