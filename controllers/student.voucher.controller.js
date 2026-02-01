const db = require("../config/db");

exports.myVouchers = async (req, res) => {
  const studentId = req.user.id;

  const [rows] = await db.promise().query(
    `SELECT voucher_no, fee_month, amount, status
     FROM fee_vouchers
     WHERE student_id = ?`,
    [studentId]
  );

  res.json(rows);
};