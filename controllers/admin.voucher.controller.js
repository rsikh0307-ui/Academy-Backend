const db = require("../config/db");
const { createNotification } = require("../utils/notification.util");

/* =====================================================
   ADMIN – GET ALL FEE VOUCHERS
===================================================== */
exports.getAllVouchers = async (req, res) => {
  try {
    const [rows] = await db.promise().query(
      `SELECT 
         fv.id,
         fv.voucher_no,
         fv.fee_month,
         fv.amount,
         fv.status,
         fv.created_at,
         s.id AS student_id,
         s.name AS student_name,
         u.id AS parent_user_id
       FROM fee_vouchers fv
       JOIN students s ON fv.student_id = s.id
       LEFT JOIN users u ON u.id = s.parent_user_id
       ORDER BY fv.created_at DESC`
    );

    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Fetch vouchers failed" });
  }
};

/* =====================================================
   ADMIN – MARK VOUCHER AS PAID
===================================================== */
exports.markVoucherPaid = async (req, res) => {
  try {
    const { id } = req.params;

    // 1️⃣ Update voucher status
    await db.promise().query(
      `UPDATE fee_vouchers
       SET status = 'paid'
       WHERE id = ?`,
      [id]
    );

    // 2️⃣ Fetch voucher + student + parent
    const [[row]] = await db.promise().query(
      `SELECT 
         fv.voucher_no,
         fv.amount,
         fv.fee_month,
         s.name AS student_name,
         u.id AS parent_user_id,
         su.id AS student_user_id
       FROM fee_vouchers fv
       JOIN students s ON s.id = fv.student_id
       LEFT JOIN users u ON u.id = s.parent_user_id
       LEFT JOIN users su ON su.id = s.user_id
       WHERE fv.id = ?`,
      [id]
    );

    // 3️⃣ Notify parent
    if (row?.parent_user_id) {
      await createNotification(
        row.parent_user_id,
        "Fee Paid",
        `Fee voucher ${row.voucher_no} for ${row.fee_month} has been marked as PAID.`
      );
    }

    // 4️⃣ Notify student
    if (row?.student_user_id) {
      await createNotification(
        row.student_user_id,
        "Fee Paid",
        `Your fee voucher ${row.voucher_no} has been marked as PAID.`
      );
    }

    res.json({
      message: "Voucher marked as paid successfully",
      voucher_no: row?.voucher_no,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Mark voucher paid failed" });
  }
};

/* =====================================================
   ADMIN – GET SINGLE VOUCHER DETAIL
===================================================== */
exports.getVoucherDetail = async (req, res) => {
  try {
    const { id } = req.params;

    const [[row]] = await db.promise().query(
      `SELECT 
         fv.voucher_no,
         fv.fee_month,
         fv.amount,
         fv.status,
         fv.created_at,
         s.name AS student_name,
         s.email AS student_email
       FROM fee_vouchers fv
       JOIN students s ON s.id = fv.student_id
       WHERE fv.id = ?`,
      [id]
    );

    if (!row) {
      return res.status(404).json({ message: "Voucher not found" });
    }

    res.json(row);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Fetch voucher detail failed" });
  }
};