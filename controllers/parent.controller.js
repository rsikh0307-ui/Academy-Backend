const db = require("../config/db");

/* =========================================
   VIEW CHILD FEES (PARENT)
========================================= */
exports.viewFees = async (req, res) => {
  try {
    const parentId = req.user.id;

    const [rows] = await db.promise().query(
      `SELECT s.name AS student, sf.amount, sf.fee_month, sf.status
       FROM parents p
       JOIN students s ON p.student_id = s.id
       JOIN student_fees sf ON sf.student_id = s.id
       WHERE p.id = ?`,
      [parentId]
    );

    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Parent fees fetch failed" });
  }
};