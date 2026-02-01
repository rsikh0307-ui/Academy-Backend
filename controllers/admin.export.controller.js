const db = require("../config/db");
const { generateAttendancePDF } = require("../utils/pdf.util");

/* =====================================================
   ADMIN – EXPORT ATTENDANCE PDF (CLASS WISE)
===================================================== */
exports.exportAttendancePDF = async (req, res) => {
  try {
    const { class_id } = req.params;

    const [rows] = await db.promise().query(
      `SELECT 
         s.name AS student,
         IFNULL(a.status,'absent') AS status,
         IFNULL(a.late_minutes,0) AS late_minutes,
         DATE(lc.start_time) AS date
       FROM live_classes lc
       JOIN student_courses sc ON sc.course_id = lc.course_id
       JOIN students s ON s.id = sc.student_id
       LEFT JOIN attendance a
         ON a.student_id = s.id
         AND a.live_class_id = lc.id
       WHERE lc.id = ?`,
      [class_id]
    );

    generateAttendancePDF(res, "Attendance Report", rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Attendance PDF export failed" });
  }
};