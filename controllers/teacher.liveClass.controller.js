const db = require("../config/db");

/* =====================================================
   TEACHER – JOIN LIVE CLASS
===================================================== */
exports.joinLiveClass = async (req, res) => {
  try {
    const { class_id } = req.params;

    const [[cls]] = await db.promise().query(
      `SELECT id, meeting_link, status
       FROM live_classes
       WHERE id = ? AND teacher_id = ?`,
      [class_id, req.user.id]
    );

    if (!cls) {
      return res.status(404).json({ message: "Class not found" });
    }

    if (cls.status !== "live") {
      return res.status(400).json({ message: "Class is not live yet" });
    }

    res.json({
      message: "Join class",
      meeting_link: cls.meeting_link,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Join live class failed" });
  }
};

/* =====================================================
   TEACHER – VIEW STUDENTS ATTENDANCE (LIVE CLASS)
===================================================== */
exports.classStudents = async (req, res) => {
  try {
    const { class_id } = req.params;

    const [rows] = await db.promise().query(
      `SELECT 
         s.id,
         s.name,
         a.status,
         a.late_minutes
       FROM attendance a
       JOIN students s ON s.id = a.student_id
       WHERE a.live_class_id = ?`,
      [class_id]
    );

    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Fetch students failed" });
  }
};