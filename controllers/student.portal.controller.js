const db = require("../config/db");

/* =========================================
   STUDENT DASHBOARD
========================================= */
exports.dashboard = async (req, res) => {
  try {
    const studentId = req.user.id;

    const [fees] = await db.promise().query(
      `SELECT amount, fee_month, status
       FROM student_fees
       WHERE student_id = ?`,
      [studentId]
    );

    res.json({ fees });
  } catch (err) {
    res.status(500).json({ error: "Student dashboard failed" });
  }
};
