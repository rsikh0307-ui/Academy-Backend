const db = require("../config/db");

/* =====================================================
   ADMIN – COURSE WISE STUDENT ATTENDANCE
===================================================== */
exports.courseWiseAttendance = async (req, res) => {
  try {
    const [rows] = await db.promise().query(`
      SELECT
        c.id AS course_id,
        c.name AS course_name,
        COUNT(a.id) AS total,
        SUM(CASE WHEN a.status = 'present' THEN 1 ELSE 0 END) AS present,
        SUM(CASE WHEN a.status = 'absent' THEN 1 ELSE 0 END) AS absent
      FROM courses c
      LEFT JOIN live_classes lc ON lc.course_id = c.id
      LEFT JOIN attendance a ON a.live_class_id = lc.id
      GROUP BY c.id
    `);

    const result = rows.map(r => ({
      course: r.course_name,
      total: r.total || 0,
      present: r.present || 0,
      absent: r.absent || 0,
      percentage: r.total
        ? ((r.present / r.total) * 100).toFixed(2)
        : "0.00"
    }));

    res.json(result);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Course-wise attendance failed" });
  }
};
