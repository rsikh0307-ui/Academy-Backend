const db = require("../config/db");

/* =====================================================
   TEACHER DASHBOARD – TODAY CLASSES
===================================================== */
exports.todayClasses = async (req, res) => {
  try {
    const teacherId = req.user.id;

    const [classes] = await db.promise().query(
      `SELECT 
         id,
         title,
         start_time,
         duration_minutes,
         status,
         meeting_link
       FROM live_classes
       WHERE teacher_id = ?
       AND DATE(start_time) = CURDATE()
       ORDER BY start_time ASC`,
      [teacherId]
    );

    res.json(classes);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Fetch today classes failed" });
  }
};

/* =====================================================
   TEACHER DASHBOARD – ALERTS
===================================================== */
exports.teacherAlerts = async (req, res) => {
  try {
    const teacherId = req.user.id;

    const [alerts] = await db.promise().query(
      `SELECT 
         id,
         title,
         status,
         start_time
       FROM live_classes
       WHERE teacher_id = ?
       AND (
         status = 'live'
         OR status = 'cancelled'
         OR start_time BETWEEN NOW() AND DATE_ADD(NOW(), INTERVAL 30 MINUTE)
       )
       ORDER BY start_time ASC`,
      [teacherId]
    );

    const formatted = alerts.map(cls => {
      let message = "";

      if (cls.status === "live") {
        message = `🟢 Live now: ${cls.title}`;
      } else if (cls.status === "cancelled") {
        message = `🚫 Cancelled: ${cls.title}`;
      } else {
        message = `⏰ Upcoming class: ${cls.title}`;
      }

      return {
        class_id: cls.id,
        message,
        start_time: cls.start_time,
        status: cls.status
      };
    });

    res.json(formatted);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Fetch teacher alerts failed" });
  }
};
