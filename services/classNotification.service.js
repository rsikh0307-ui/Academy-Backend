const cron = require("node-cron");
const db = require("../config/db");

/*
  Every minute check upcoming classes
*/
cron.schedule("* * * * *", async () => {
  try {
    const [classes] = await db.promise().query(`
      SELECT 
        lc.id,
        lc.title,
        lc.start_time,
        s.id AS student_id
      FROM live_classes lc
      JOIN student_courses sc ON sc.course_id = lc.course_id
      JOIN students s ON s.id = sc.student_id
      WHERE lc.start_time BETWEEN NOW() AND DATE_ADD(NOW(), INTERVAL 5 MINUTE)
      AND lc.notified = 0
    `);

    for (const cls of classes) {
      // 🔔 SEND NOTIFICATION (Socket / Email / WhatsApp later)
      console.log(
        `🔔 Notify student ${cls.student_id}: Class "${cls.title}" starting soon`
      );
    }

    if (classes.length) {
      await db.promise().query(
        `UPDATE live_classes SET notified = 1 WHERE id = ?`,
        [classes[0].id]
      );
    }
  } catch (err) {
    console.error("Class notification failed", err);
  }
});