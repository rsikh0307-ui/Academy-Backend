const cron = require("node-cron");
const db = require("../config/db");
const { generateVoucherNo } = require("../utils/voucher.util");
const { getMonthDates } = require("../utils/date.util");
const { sendReceiptEmail } = require("../utils/email.util");
const { sendWhatsAppVoucher } = require("../utils/whatsapp.util");

/* =====================================================
   MONTHLY AUTO VOUCHER GENERATION (DUPLICATE SAFE)
   Runs on 1st of every month at 9 AM
===================================================== */
cron.schedule("0 9 1 * *", async () => {
  try {
    console.log("📅 Monthly voucher cron started");

    const { monthName, lastDay } = getMonthDates();

    /* =====================================
       1️⃣ GET ALL ACTIVE STUDENTS
    ===================================== */
    const [students] = await db.promise().query(`
      SELECT 
        s.id AS student_id,
        u.email,
        s.phone
      FROM students s
      JOIN users u ON u.id = s.user_id
      WHERE s.status = 'active'
    `);

    /* =====================================
       2️⃣ LOOP STUDENTS
    ===================================== */
    for (const student of students) {

      /* 🔒 DUPLICATE CHECK (student + month) */
      const [[exists]] = await db.promise().query(
        `SELECT id 
         FROM fee_vouchers
         WHERE student_id = ? AND fee_month = ?`,
        [student.student_id, monthName]
      );

      if (exists) {
        console.log(
          `⏭️ Skipped: Voucher already exists for student ${student.student_id} (${monthName})`
        );
        continue;
      }

      /* =====================================
         3️⃣ GENERATE VOUCHER
      ===================================== */
      const voucherNo = generateVoucherNo();
      const amount = 3000; // 🔧 default monthly fee

      await db.promise().query(
        `INSERT INTO fee_vouchers
         (student_id, amount, fee_month, due_date, voucher_no, status)
         VALUES (?, ?, ?, ?, ?, 'unpaid')`,
        [
          student.student_id,
          amount,
          monthName,
          lastDay,
          voucherNo
        ]
      );

      console.log(
        `✅ Voucher generated → Student ${student.student_id} | ${voucherNo}`
      );

      /* =====================================
         4️⃣ SEND EMAIL
      ===================================== */
      if (student.email) {
        await sendReceiptEmail(
          student.email,
          voucherNo,
          amount,
          monthName,
          lastDay
        );
        console.log(`📧 Email sent → ${student.email}`);
      }

      /* =====================================
         5️⃣ SEND WHATSAPP
      ===================================== */
      if (student.phone) {
        await sendWhatsAppVoucher(
          student.phone,
          voucherNo,
          amount,
          monthName,
          lastDay
        );
        console.log(`📲 WhatsApp sent → ${student.phone}`);
      }
    }

    console.log("🎉 Monthly voucher cron completed successfully");
  } catch (err) {
    console.error("❌ Monthly voucher cron failed:", err);
  }
});
