const db = require("../config/db");

/* =====================================================
   STUDENT JOIN CLASS → AUTO ATTENDANCE + LATE TIME
===================================================== */
exports.joinClass = async (req, res) => {
  try {
    const { live_class_id } = req.body;
    const student_id = req.user.id;

    if (!live_class_id) {
      return res.status(400).json({ message: "live_class_id required" });
    }

    // Get class start time
    const [[cls]] = await db.promise().query(
      `SELECT start_time FROM live_classes WHERE id = ?`,
      [live_class_id]
    );

    if (!cls) {
      return res.status(404).json({ message: "Class not found" });
    }

    // Calculate late minutes
    const classStart = new Date(cls.start_time);
    const now = new Date();

    let lateMinutes = 0;
    if (now > classStart) {
      lateMinutes = Math.floor((now - classStart) / 60000); // minutes
    }

    // Insert attendance (duplicate safe)
    await db.promise().query(
      `INSERT IGNORE INTO attendance
       (student_id, live_class_id, status, late_minutes)
       VALUES (?, ?, 'present', ?)`,
      [student_id, live_class_id, lateMinutes]
    );

    res.json({
      message: "Joined class successfully",
      late_minutes: lateMinutes,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Join class failed" });
  }
};
