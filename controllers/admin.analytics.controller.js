const db = require("../config/db");

/* ======================================
   PAID vs PENDING FEES (ADMIN)
====================================== */
exports.paidVsPending = async (req, res) => {
  try {
    const [rows] = await db.promise().query(`
      SELECT status, COUNT(*) AS total
      FROM fee_vouchers
      GROUP BY status
    `);

    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Analytics failed" });
  }
};

/* ======================================
   TOTAL REVENUE
====================================== */
exports.totalRevenue = async (req, res) => {
  try {
    const [[row]] = await db.promise().query(`
      SELECT SUM(amount) AS total
      FROM fee_vouchers
      WHERE status = 'paid'
    `);

    res.json({ revenue: row.total || 0 });
  } catch (err) {
    res.status(500).json({ error: "Revenue fetch failed" });
  }
};
