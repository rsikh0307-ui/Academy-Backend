const db = require("../config/db");
const { createNotification } = require("../utils/notification.util");

/* =====================================================
   STUDENT – JOIN LIVE CLASS
   (AUTO ATTENDANCE + LATE TIME + TEACHER NOTIFICATION)
===================================================== */
exports.joinLiveClass = async (req, res) => {
  try {
    const { class_id } = req.params;
    const studentUserId = req.user.id;

    /* ===============================
       1️⃣ GET STUDENT RECORD
    =============================== */
    const [[student]] = await db.promise().query(
      `SELECT id, name
       FROM students
       WHERE user_id = ?`,
      [studentUserId]
    );

    if (!student) {
      return res.status(404).json({ message: "Student not found" });
    }

    /* ===============================
       2️⃣ GET LIVE CLASS
    =============================== */
    const [[cls]] = await db.promise().query(
      `SELECT id, title, start_time, status, meeting_link, teacher_id
       FROM live_classes
       WHERE id = ?`,
      [class_id]
    );

    if (!cls) {
      return res.status(404).json({ message: "Class not found" });
    }

    if (cls.status !== "live") {
      return res.status(400).json({ message: "Class is not live yet" });
    }

    /* ===============================
       3️⃣ CALCULATE LATE MINUTES
    =============================== */
    const classStart = new Date(cls.start_time);
    const now = new Date();

    let lateMinutes = 0;
    if (now > classStart) {
      lateMinutes = Math.floor((now - classStart) / 60000);
    }

    /* ===============================
       4️⃣ AUTO ATTENDANCE (DUPLICATE SAFE)
    =============================== */
    await db.promise().query(
      `INSERT IGNORE INTO attendance
       (student_id, live_class_id, status, late_minutes, joined_at)
       VALUES (?, ?, 'present', ?, NOW())`,
      [student.id, cls.id, lateMinutes]
    );

    /* ===============================
       5️⃣ 🔔 NOTIFY TEACHER
    =============================== */
    if (cls.teacher_id) {
      await createNotification(
        cls.teacher_id,
        "Student Joined Class",
        `${student.name} has joined your live class "${cls.title}".`
      );
    }

    /* ===============================
       6️⃣ RESPONSE
    =============================== */
    res.json({
      message: "Joined live class successfully",
      meeting_link: cls.meeting_link,
      late_minutes: lateMinutes,
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Join live class failed" });
  }
};