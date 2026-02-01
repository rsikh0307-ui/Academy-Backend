const db = require("../config/db");

/* CREATE LIVE CLASS (ADMIN / TEACHER) */
exports.createLiveClass = async (req, res) => {
  const { course_id, title, start_time } = req.body;

  const room = `AMA-${Date.now()}`;
  const link = `https://meet.jit.si/${room}`;

  await db.promise().query(
    `INSERT INTO live_classes (course_id, teacher_id, title, meeting_link, start_time)
     VALUES (?, ?, ?, ?, ?)`,
    [course_id, req.user.id, title, link, start_time]
  );

  res.json({
    message: "Live class created",
    meeting_link: link
  });
};

/* GET LIVE CLASSES */
exports.getLiveClasses = async (req, res) => {
  const [rows] = await db.promise().query(
    `SELECT * FROM live_classes WHERE status != 'ended'`
  );
  res.json(rows);
};