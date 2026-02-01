const db = require("../config/db");

/* =====================================================
   PARENT DASHBOARD SUMMARY (CARDS)
===================================================== */
exports.dashboardCards = async (req, res) => {
  try {
    const parentId = req.user.id;
    const { student_id } = req.params;

    // Attendance stats
    const [[att]] = await db.promise().query(
      `SELECT
         COUNT(lc.id) AS total_classes,
         SUM(CASE WHEN a.status='present' THEN 1 ELSE 0 END) AS present
       FROM live_classes lc
       JOIN student_courses sc ON sc.course_id = lc.course_id
       JOIN students s ON s.id = sc.student_id
       LEFT JOIN attendance a
         ON a.live_class_id = lc.id
         AND a.student_id = s.id
       WHERE s.parent_id = ?
       AND s.id = ?
       AND lc.start_time < NOW()`,
      [parentId, student_id]
    );

    const total = att.total_classes || 0;
    const present = att.present || 0;
    const absent = total - present;
    const percentage = total ? ((present / total) * 100).toFixed(2) : "0.00";

    // Fee stats
    const [[fees]] = await db.promise().query(
      `SELECT
         SUM(amount) AS total_fee,
         SUM(CASE WHEN status='paid' THEN amount ELSE 0 END) AS paid_fee
       FROM fee_vouchers fv
       JOIN students s ON s.id = fv.student_id
       WHERE s.parent_id = ?
       AND s.id = ?`,
      [parentId, student_id]
    );

    const totalFee = fees.total_fee || 0;
    const paidFee = fees.paid_fee || 0;
    const pendingFee = totalFee - paidFee;

    res.json({
      attendance: {
        total_classes: total,
        present,
        absent,
        percentage,
      },
      fees: {
        total: totalFee,
        paid: paidFee,
        pending: pendingFee,
      },
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Parent dashboard cards failed" });
  }
};

/* =====================================================
   PARENT DASHBOARD CHARTS
===================================================== */
exports.dashboardCharts = async (req, res) => {
  try {
    const parentId = req.user.id;
    const { student_id } = req.params;

    // Attendance chart
    const [attendanceChart] = await db.promise().query(
      `SELECT
         IFNULL(a.status,'absent') AS status,
         COUNT(*) AS total
       FROM live_classes lc
       JOIN student_courses sc ON sc.course_id = lc.course_id
       JOIN students s ON s.id = sc.student_id
       LEFT JOIN attendance a
         ON a.live_class_id = lc.id
         AND a.student_id = s.id
       WHERE s.parent_id = ?
       AND s.id = ?
       AND lc.start_time < NOW()
       GROUP BY status`,
      [parentId, student_id]
    );

    // Fee chart
    const [feeChart] = await db.promise().query(
      `SELECT
         status,
         SUM(amount) AS total
       FROM fee_vouchers fv
       JOIN students s ON s.id = fv.student_id
       WHERE s.parent_id = ?
       AND s.id = ?
       GROUP BY status`,
      [parentId, student_id]
    );

    res.json({
      attendance_chart: attendanceChart,
      fee_chart: feeChart,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Parent dashboard charts failed" });
  }
};