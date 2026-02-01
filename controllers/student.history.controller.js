const db = require("../config/db");

/* =====================================================
   STUDENT CLASS HISTORY + ATTENDANCE
===================================================== */
exports.classHistory = async (req, res) => {
  try {
    const studentId = req.user.id;

    const [rows] = await db.promise().query(
      `SELECT
         lc.id AS class_id,
         lc.title,
         lc.start_time,
         lc.duration_minutes,
         lc.status,
         c.name AS course_name,
         IFNULL(a.status, 'absent') AS attendance_status,
         IFNULL(a.late_minutes, 0) AS late_minutes
       FROM live_classes lc
       JOIN courses c ON c.id = lc.course_id
       JOIN student_courses sc ON sc.course_id = lc.course_id
       LEFT JOIN attendance a
         ON a.live_class_id = lc.id
         AND a.student_id = ?
       WHERE sc.student_id = ?
       AND lc.start_time < NOW()
       ORDER BY lc.start_time DESC`,
      [studentId, studentId]
    );

    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Fetch class history failed" });
  }
};