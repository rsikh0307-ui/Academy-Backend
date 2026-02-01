const db = require("../config/db");

/* =====================================================
   PARENT – CHILD BASIC INFO
===================================================== */
exports.childProfile = async (req, res) => {
  try {
    const parentId = req.user.id;

    const [rows] = await db.promise().query(
      `SELECT 
         s.id,
         s.name,
         s.email
       FROM students s
       WHERE s.parent_id = ?`,
      [parentId]
    );

    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Fetch child profile failed" });
  }
};

/* =====================================================
   PARENT – ATTENDANCE SUMMARY
===================================================== */
exports.attendanceSummary = async (req, res) => {
  try {
    const parentId = req.user.id;
    const { student_id } = req.params;

    const [[stats]] = await db.promise().query(
      `SELECT
         COUNT(lc.id) AS total_classes,
         SUM(CASE WHEN a.status='present' THEN 1 ELSE 0 END) AS present
       FROM live_classes lc
       JOIN student_courses sc ON sc.course_id = lc.course_id
       JOIN students s ON s.id = sc.student_id
       LEFT JOIN attendance a
         ON a.live_class_id = lc.id
         AND a.student_id = s.id
       WHERE s.parent_id = ?
       AND s.id = ?
       AND lc.start_time < NOW()`,
      [parentId, student_id]
    );

    const total = stats.total_classes || 0;
    const present = stats.present || 0;
    const percentage = total
      ? ((present / total) * 100).toFixed(2)
      : "0.00";

    res.json({
      total_classes: total,
      present,
      absent: total - present,
      percentage,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Attendance summary failed" });
  }
};

/* =====================================================
   PARENT – ATTENDANCE HISTORY
===================================================== */
exports.attendanceHistory = async (req, res) => {
  try {
    const parentId = req.user.id;
    const { student_id } = req.params;

    const [rows] = await db.promise().query(
      `SELECT
         lc.title,
         lc.start_time,
         c.name AS course,
         IFNULL(a.status,'absent') AS status,
         IFNULL(a.late_minutes,0) AS late_minutes
       FROM live_classes lc
       JOIN courses c ON c.id = lc.course_id
       JOIN student_courses sc ON sc.course_id = lc.course_id
       JOIN students s ON s.id = sc.student_id
       LEFT JOIN attendance a
         ON a.live_class_id = lc.id
         AND a.student_id = s.id
       WHERE s.parent_id = ?
       AND s.id = ?
       AND lc.start_time < NOW()
       ORDER BY lc.start_time DESC`,
      [parentId, student_id]
    );

    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Attendance history failed" });
  }
};

/* =====================================================
   PARENT – FEE STATUS
===================================================== */
exports.feeStatus = async (req, res) => {
  try {
    const parentId = req.user.id;
    const { student_id } = req.params;

    const [rows] = await db.promise().query(
      `SELECT
         fv.voucher_no,
         fv.fee_month,
         fv.amount,
         fv.status
       FROM fee_vouchers fv
       JOIN students s ON s.id = fv.student_id
       WHERE s.parent_id = ?
       AND s.id = ?
       ORDER BY fv.fee_month DESC`,
      [parentId, student_id]
    );

    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Fee status failed" });
  }
};

/* =====================================================
   PARENT – CLASS TIMETABLE (VIEW ONLY)
===================================================== */
exports.classTimetable = async (req, res) => {
  try {
    const parentId = req.user.id;
    const { student_id } = req.params;

    const [rows] = await db.promise().query(
      `SELECT
         lc.title,
         lc.start_time,
         lc.status,
         c.name AS course
       FROM live_classes lc
       JOIN courses c ON c.id = lc.course_id
       JOIN student_courses sc ON sc.course_id = lc.course_id
       JOIN students s ON s.id = sc.student_id
       WHERE s.parent_id = ?
       AND s.id = ?
       ORDER BY lc.start_time DESC`,
      [parentId, student_id]
    );

    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Class timetable failed" });
  }
};