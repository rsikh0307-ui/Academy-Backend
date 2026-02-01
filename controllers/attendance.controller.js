const db = require("../config/db");

/* MARK STUDENT ATTENDANCE */
exports.markAttendance = async (req, res) => {
  const { live_class_id, student_id, status } = req.body;

  await db.promise().query(
    `INSERT INTO attendance (student_id, live_class_id, status)
     VALUES (?, ?, ?)`,
    [student_id, live_class_id, status]
  );

  res.json({ message: "Attendance marked" });
};

/* ADMIN VIEW */
exports.viewAttendance = async (req, res) => {
  const [rows] = await db.promise().query(
    `SELECT * FROM attendance WHERE live_class_id=?`,
    [req.params.classId]
  );
  res.json(rows);
};