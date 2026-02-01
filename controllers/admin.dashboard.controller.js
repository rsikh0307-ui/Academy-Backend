const db = require("../config/db");

/* =====================================================
   1️⃣ FEE SUMMARY (PAID / PENDING)
===================================================== */
exports.feeSummary = async (req, res) => {
  try {
    const [[totals]] = await db.promise().query(`
      SELECT
        SUM(amount) AS total_fees,
        SUM(CASE WHEN status='paid' THEN amount ELSE 0 END) AS paid_fees,
        SUM(CASE WHEN status='unpaid' THEN amount ELSE 0 END) AS pending_fees
      FROM fee_vouchers
    `);

    const [statusChart] = await db.promise().query(`
      SELECT status, COUNT(*) AS total
      FROM fee_vouchers
      GROUP BY status
    `);

    res.json({
      summary: totals,
      chart: statusChart
    });
  } catch (err) {
    res.status(500).json({ error: "Fee summary failed" });
  }
};

/* =====================================================
   2️⃣ COURSE SUMMARY
===================================================== */
exports.courseSummary = async (req, res) => {
  try {
    const [[totalCourses]] = await db.promise().query(`
      SELECT COUNT(*) AS total FROM courses
    `);

    const [courseChart] = await db.promise().query(`
      SELECT c.name AS course, COUNT(sc.student_id) AS students
      FROM courses c
      LEFT JOIN student_courses sc ON sc.course_id = c.id
      GROUP BY c.id
    `);

    res.json({
      total: totalCourses.total,
      chart: courseChart
    });
  } catch (err) {
    res.status(500).json({ error: "Course summary failed" });
  }
};

/* =====================================================
   3️⃣ ATTENDANCE SUMMARY
===================================================== */
exports.attendanceSummary = async (req, res) => {
  try {
    const [[stats]] = await db.promise().query(`
      SELECT
        COUNT(*) AS total_classes,
        SUM(CASE WHEN status='present' THEN 1 ELSE 0 END) AS present,
        SUM(CASE WHEN status='absent' THEN 1 ELSE 0 END) AS absent
      FROM attendance
    `);

    res.json({
      total_classes: stats.total_classes,
      present: stats.present,
      absent: stats.absent
    });
  } catch (err) {
    res.status(500).json({ error: "Attendance summary failed" });
  }
};

/* =====================================================
   4️⃣ STUDENT SUMMARY
===================================================== */
exports.studentSummary = async (req, res) => {
  try {
    const [[stats]] = await db.promise().query(`
      SELECT
        COUNT(*) AS total,
        SUM(CASE WHEN status='active' THEN 1 ELSE 0 END) AS active,
        SUM(CASE WHEN status='inactive' THEN 1 ELSE 0 END) AS inactive
      FROM students
    `);

    res.json(stats);
  } catch (err) {
    res.status(500).json({ error: "Student summary failed" });
  }
};

/* =====================================================
   5️⃣ TEACHER SUMMARY
===================================================== */
exports.teacherSummary = async (req, res) => {
  try {
    const [[stats]] = await db.promise().query(`
      SELECT
        COUNT(*) AS total,
        SUM(CASE WHEN status='active' THEN 1 ELSE 0 END) AS active
      FROM teachers
    `);

    res.json(stats);
  } catch (err) {
    res.status(500).json({ error: "Teacher summary failed" });
  }
};
