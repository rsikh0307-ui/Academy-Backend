const db = require("../config/db");
const { generateVoucherNo } = require("../utils/voucher.util");

/* =====================================================
   ASSIGN FEE + AUTO VOUCHER (SAFE) – ADMIN
===================================================== */
exports.assignFee = async (req, res) => {
  try {
    const { student_id, course_id, amount, fee_month, due_date } = req.body;

    if (!student_id || !amount || !fee_month) {
      return res.status(400).json({
        message: "student_id, amount, fee_month required",
      });
    }

    // 🔒 DUPLICATE CHECK (student + month)
    const [[exists]] = await db.promise().query(
      `SELECT id FROM fee_vouchers
       WHERE student_id = ? AND fee_month = ?`,
      [student_id, fee_month]
    );

    if (exists) {
      return res.status(409).json({
        message: "Voucher already exists for this student & month",
      });
    }

    const voucherNo = generateVoucherNo();

    // 1️⃣ Insert voucher
    await db.promise().query(
      `INSERT INTO fee_vouchers
       (student_id, course_id, amount, fee_month, due_date, voucher_no, status)
       VALUES (?, ?, ?, ?, ?, ?, 'unpaid')`,
      [
        student_id,
        course_id || null,
        amount,
        fee_month,
        due_date || null,
        voucherNo,
      ]
    );

    res.status(201).json({
      message: "Fee assigned & voucher generated",
      voucher_no: voucherNo,
    });
  } catch (err) {
    console.error(err);

    // DB-level duplicate safety
    if (err.code === "ER_DUP_ENTRY") {
      return res.status(409).json({
        message: "Duplicate voucher blocked by database",
      });
    }

    res.status(500).json({ error: "Assign fee failed" });
  }
};

/* =====================================================
   MARK VOUCHER AS PAID – ADMIN
===================================================== */
exports.markAsPaid = async (req, res) => {
  try {
    const { voucher_no, paid_amount, method, reference } = req.body;

    if (!voucher_no || !paid_amount) {
      return res.status(400).json({
        message: "voucher_no & paid_amount required",
      });
    }

    // 1️⃣ Get voucher
    const [[voucher]] = await db.promise().query(
      `SELECT student_id, status FROM fee_vouchers WHERE voucher_no = ?`,
      [voucher_no]
    );

    if (!voucher) {
      return res.status(404).json({ message: "Voucher not found" });
    }

    if (voucher.status === "paid") {
      return res.status(409).json({ message: "Voucher already paid" });
    }

    // 2️⃣ Insert payment
    await db.promise().query(
      `INSERT INTO payments (voucher_no, paid_amount, method, reference)
       VALUES (?, ?, ?, ?)`,
      [voucher_no, paid_amount, method || "cash", reference || null]
    );

    // 3️⃣ Update voucher status
    await db.promise().query(
      `UPDATE fee_vouchers SET status = 'paid' WHERE voucher_no = ?`,
      [voucher_no]
    );

    res.json({
      message: "Voucher marked as PAID",
      voucher_no,
      status: "paid",
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Mark as paid failed" });
  }
};

/* =====================================================
   ADMIN – VIEW ALL VOUCHERS
===================================================== */
exports.adminAllVouchers = async (req, res) => {
  try {
    const [rows] = await db.promise().query(
      `SELECT fv.voucher_no,
              s.name AS student,
              fv.fee_month,
              fv.amount,
              fv.status,
              fv.created_at
       FROM fee_vouchers fv
       JOIN students s ON fv.student_id = s.id
       ORDER BY fv.created_at DESC`
    );

    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Fetch vouchers failed" });
  }
};

/* =====================================================
   STUDENT / PARENT – VIEW OWN VOUCHERS
===================================================== */
exports.myVouchers = async (req, res) => {
  try {
    const studentId = req.user.id;

    const [rows] = await db.promise().query(
      `SELECT voucher_no, fee_month, amount, status, due_date
       FROM fee_vouchers
       WHERE student_id = ?
       ORDER BY fee_month DESC`,
      [studentId]
    );

    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Fetch vouchers failed" });
  }
};

/* =====================================================
   MONTHLY REPORT – ADMIN
===================================================== */
exports.monthlyReport = async (req, res) => {
  try {
    const { fee_month } = req.query;

    if (!fee_month) {
      return res.status(400).json({ message: "fee_month required" });
    }

    const [rows] = await db.promise().query(
      `SELECT s.name AS student,
              fv.voucher_no,
              fv.amount,
              fv.status
       FROM fee_vouchers fv
       JOIN students s ON fv.student_id = s.id
       WHERE fv.fee_month = ?`,
      [fee_month]
    );

    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Monthly report failed" });
  }
};
