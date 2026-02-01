const db = require("../config/db");
const { createNotification } = require("../utils/notification.util");

/* =====================================================
   ADMIN CREATE LIVE CLASS (CUSTOM DURATION)
===================================================== */
exports.createLiveClass = async (req, res) => {
  try {
    const { course_id, title, start_time, duration_minutes } = req.body;

    if (!course_id || !title || !start_time) {
      return res.status(400).json({
        message: "course_id, title, start_time are required",
      });
    }

    const duration = duration_minutes ? Number(duration_minutes) : 60;

    const room = `AMA-${Date.now()}`;
    const meeting_link = `https://meet.jit.si/${room}`;

    const [result] = await db.promise().query(
      `INSERT INTO live_classes
       (course_id, teacher_id, title, meeting_link, start_time, duration_minutes, status)
       VALUES (?, ?, ?, ?, ?, ?, 'scheduled')`,
      [
        course_id,
        req.user.id,
        title,
        meeting_link,
        start_time,
        duration,
      ]
    );

    /* 🔔 NOTIFY TEACHER */
    await createNotification(
      req.user.id,
      "Live Class Scheduled",
      `Your class "${title}" has been scheduled.`
    );

    res.status(201).json({
      message: "Live class created successfully",
      class_id: result.insertId,
      start_time,
      duration_minutes: duration,
      meeting_link,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Create live class failed" });
  }
};

/* =====================================================
   ADMIN GET ALL LIVE CLASSES
===================================================== */
exports.getAllLiveClasses = async (req, res) => {
  try {
    const [rows] = await db.promise().query(
      `SELECT 
         lc.id,
         lc.title,
         lc.start_time,
         lc.duration_minutes,
         lc.status,
         lc.meeting_link,
         c.name AS course_name
       FROM live_classes lc
       JOIN courses c ON c.id = lc.course_id
       ORDER BY lc.start_time DESC`
    );

    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Fetch live classes failed" });
  }
};

/* =====================================================
   ADMIN UPDATE CLASS DURATION
===================================================== */
exports.updateClassDuration = async (req, res) => {
  try {
    const { id } = req.params;
    const { duration_minutes } = req.body;

    if (!duration_minutes) {
      return res.status(400).json({
        message: "duration_minutes required",
      });
    }

    await db.promise().query(
      `UPDATE live_classes
       SET duration_minutes = ?
       WHERE id = ?`,
      [Number(duration_minutes), id]
    );

    res.json({
      message: "Class duration updated successfully",
      duration_minutes,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Update duration failed" });
  }
};

/* =====================================================
   ADMIN RESCHEDULE LIVE CLASS (DATE + TIME)
===================================================== */
exports.rescheduleLiveClass = async (req, res) => {
  try {
    const { id } = req.params;
    const { start_time } = req.body;

    if (!start_time) {
      return res.status(400).json({
        message: "start_time required",
      });
    }

    await db.promise().query(
      `UPDATE live_classes
       SET start_time = ?, status = 'scheduled'
       WHERE id = ?`,
      [start_time, id]
    );

    const [[cls]] = await db.promise().query(
      `SELECT title, teacher_id FROM live_classes WHERE id = ?`,
      [id]
    );

    /* 🔔 NOTIFY TEACHER */
    if (cls?.teacher_id) {
      await createNotification(
        cls.teacher_id,
        "Class Rescheduled",
        `Your class "${cls.title}" has been rescheduled.`
      );
    }

    res.json({
      message: "Class rescheduled successfully",
      new_start_time: start_time,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Reschedule class failed" });
  }
};

/* =====================================================
   ADMIN CANCEL LIVE CLASS
===================================================== */
exports.cancelLiveClass = async (req, res) => {
  try {
    const { id } = req.params;
    const { reason } = req.body;

    await db.promise().query(
      `UPDATE live_classes
       SET status = 'cancelled', end_time = NOW()
       WHERE id = ?`,
      [id]
    );

    const [[cls]] = await db.promise().query(
      `SELECT title, teacher_id FROM live_classes WHERE id = ?`,
      [id]
    );

    /* 🔔 NOTIFY TEACHER */
    if (cls?.teacher_id) {
      await createNotification(
        cls.teacher_id,
        "Class Cancelled",
        `Class "${cls.title}" has been cancelled. ${reason || ""}`
      );
    }

    res.json({
      message: "Class cancelled successfully",
      reason: reason || null,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Cancel class failed" });
  }
};

/* =====================================================
   ADMIN MANUALLY END LIVE CLASS
===================================================== */
exports.endLiveClass = async (req, res) => {
  try {
    const { id } = req.params;

    await db.promise().query(
      `UPDATE live_classes
       SET status = 'ended', end_time = NOW()
       WHERE id = ?`,
      [id]
    );

    const [[cls]] = await db.promise().query(
      `SELECT title, teacher_id FROM live_classes WHERE id = ?`,
      [id]
    );

    /* 🔔 NOTIFY TEACHER */
    if (cls?.teacher_id) {
      await createNotification(
        cls.teacher_id,
        "Class Ended",
        `Class "${cls.title}" has been marked as ended.`
      );
    }

    res.json({ message: "Live class ended successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "End class failed" });
  }
};