const db = require("../config/db");

/* =====================================================
   MARK TEACHER ATTENDANCE
   (Teacher marks own attendance)
===================================================== */
exports.markTeacherAttendance = async (req, res) => {
  try {
    const { live_class_id, status } = req.body;

    if (!live_class_id || !status) {
      return res.status(400).json({
        message: "live_class_id and status required",
      });
    }

    await db.promise().query(
      `INSERT INTO teacher_attendance
       (teacher_id, live_class_id, status)
       VALUES (?, ?, ?)`,
      [req.user.id, live_class_id, status]
    );

    res.json({ message: "Teacher attendance marked successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Teacher attendance failed" });
  }
};
