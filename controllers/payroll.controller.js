const db = require("../config/db");

/* =========================================
   PAY TEACHER (ADMIN)
========================================= */
exports.payTeacher = async (req, res) => {
  try {
    const { teacher_id, amount, month } = req.body;

    await db.promise().query(
      `INSERT INTO teacher_payroll (teacher_id, amount, month)
       VALUES (?, ?, ?)`,
      [teacher_id, amount, month]
    );

    res.status(201).json({ message: "Teacher paid successfully" });
  } catch (err) {
    res.status(500).json({ error: "Payroll failed" });
  }
};

/* =========================================
   PAYROLL REPORT
========================================= */
exports.report = async (req, res) => {
  const [rows] = await db.promise().query(
    `SELECT t.name, p.amount, p.month
     FROM teacher_payroll p
     JOIN teachers t ON p.teacher_id = t.id`
  );
  res.json(rows);
};