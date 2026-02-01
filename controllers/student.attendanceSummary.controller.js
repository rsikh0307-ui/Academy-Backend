const db = require("../config/db");

/* =====================================================
   STUDENT ATTENDANCE SUMMARY (PERCENTAGE)
===================================================== */
exports.attendanceSummary = async (req, res) => {
  try {
    const studentId = req.user.id;

    const [[stats]] = await db.promise().query(
      `SELECT
         COUNT(lc.id) AS total_classes,
         SUM(CASE WHEN a.status = 'present' THEN 1 ELSE 0 END) AS present_classes,
         SUM(CASE WHEN a.status = 'absent' THEN 1 ELSE 0 END) AS absent_classes
       FROM live_classes lc
       JOIN student_courses sc ON sc.course_id = lc.course_id
       LEFT JOIN attendance a
         ON a.live_class_id = lc.id
         AND a.student_id = ?
       WHERE sc.student_id = ?
       AND lc.start_time < NOW()`,
      [studentId, studentId]
    );

    const total = stats.total_classes || 0;
    const present = stats.present_classes || 0;
    const absent = total - present;

    const percentage = total
      ? ((present / total) * 100).toFixed(2)
      : "0.00";

    res.json({
      total_classes: total,
      present,
      absent,
      percentage,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Attendance summary failed" });
  }
};

/* =====================================================
   STUDENT ATTENDANCE CHART DATA
===================================================== */
exports.attendanceChart = async (req, res) => {
  try {
    const studentId = req.user.id;

    const [rows] = await db.promise().query(
      `SELECT
         IFNULL(a.status, 'absent') AS status,
         COUNT(*) AS total
       FROM live_classes lc
       JOIN student_courses sc ON sc.course_id = lc.course_id
       LEFT JOIN attendance a
         ON a.live_class_id = lc.id
         AND a.student_id = ?
       WHERE sc.student_id = ?
       AND lc.start_time < NOW()
       GROUP BY status`,
      [studentId, studentId]
    );

    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Attendance chart failed" });
  }
};