const db = require("../config/db");

/* =====================================================
   1️⃣ STUDENT ATTENDANCE CHART (PRESENT vs ABSENT)
===================================================== */
exports.studentAttendanceChart = async (req, res) => {
  try {
    const { classId } = req.params;

    const [rows] = await db.promise().query(
      `SELECT status, COUNT(*) AS total
       FROM attendance
       WHERE live_class_id = ?
       GROUP BY status`,
      [classId]
    );

    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Student attendance chart failed" });
  }
};

/* =====================================================
   2️⃣ TEACHER ATTENDANCE CHART
===================================================== */
exports.teacherAttendanceChart = async (req, res) => {
  try {
    const { classId } = req.params;

    const [rows] = await db.promise().query(
      `SELECT status, COUNT(*) AS total
       FROM teacher_attendance
       WHERE live_class_id = ?
       GROUP BY status`,
      [classId]
    );

    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Teacher attendance chart failed" });
  }
};

/* =====================================================
   3️⃣ ATTENDANCE PERCENTAGE (STUDENTS)
===================================================== */
exports.attendancePercentage = async (req, res) => {
  try {
    const { classId } = req.params;

    const [[stats]] = await db.promise().query(
      `SELECT
         COUNT(*) AS total,
         SUM(CASE WHEN status='present' THEN 1 ELSE 0 END) AS present
       FROM attendance
       WHERE live_class_id = ?`,
      [classId]
    );

    const percentage = stats.total
      ? ((stats.present / stats.total) * 100).toFixed(2)
      : 0;

    res.json({
      total_students: stats.total,
      present: stats.present,
      percentage,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Attendance percentage failed" });
  }
};