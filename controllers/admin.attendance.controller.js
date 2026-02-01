const db = require("../config/db");

/* =====================================================
   1️⃣ ADMIN – VIEW STUDENT ATTENDANCE (CLASS-WISE)
===================================================== */
exports.studentAttendanceByClass = async (req, res) => {
  try {
    const { classId } = req.params;

    const [rows] = await db.promise().query(
      `SELECT 
         s.name AS student,
         a.status,
         a.marked_at
       FROM attendance a
       JOIN students s ON s.id = a.student_id
       WHERE a.live_class_id = ?`,
      [classId]
    );

    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Student attendance fetch failed" });
  }
};

/* =====================================================
   2️⃣ ADMIN – VIEW TEACHER ATTENDANCE (CLASS-WISE)
===================================================== */
exports.teacherAttendanceByClass = async (req, res) => {
  try {
    const { classId } = req.params;

    const [rows] = await db.promise().query(
      `SELECT 
         t.name AS teacher,
         ta.status,
         ta.marked_at
       FROM teacher_attendance ta
       JOIN teachers t ON t.id = ta.teacher_id
       WHERE ta.live_class_id = ?`,
      [classId]
    );

    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Teacher attendance fetch failed" });
  }
};

/* =====================================================
   3️⃣ ADMIN – ATTENDANCE SUMMARY (PERCENTAGE)
===================================================== */
exports.attendanceSummary = async (req, res) => {
  try {
    const { classId } = req.params;

    const [[studentStats]] = await db.promise().query(
      `SELECT
         COUNT(*) AS total,
         SUM(CASE WHEN status='present' THEN 1 ELSE 0 END) AS present
       FROM attendance
       WHERE live_class_id = ?`,
      [classId]
    );

    const percentage = studentStats.total
      ? ((studentStats.present / studentStats.total) * 100).toFixed(2)
      : 0;

    res.json({
      total_students: studentStats.total,
      present: studentStats.present,
      attendance_percentage: percentage
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Attendance summary failed" });
  }
};
