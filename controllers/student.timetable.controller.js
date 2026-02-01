const db = require("../config/db");

/* =====================================================
   STUDENT TIMETABLE DASHBOARD
===================================================== */
exports.studentTimetable = async (req, res) => {
  try {
    const studentId = req.user.id;

    const [rows] = await db.promise().query(
      `SELECT 
         lc.id,
         lc.title,
         lc.start_time,
         lc.duration_minutes,
         lc.status,
         lc.meeting_link,
         c.name AS course_name
       FROM live_classes lc
       JOIN student_courses sc ON sc.course_id = lc.course_id
       JOIN courses c ON c.id = lc.course_id
       WHERE sc.student_id = ?
       ORDER BY lc.start_time DESC`,
      [studentId]
    );

    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Student timetable failed" });
  }
};
