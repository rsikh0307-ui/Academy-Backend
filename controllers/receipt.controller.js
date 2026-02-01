const db = require("../config/db");
const PDFDocument = require("pdfkit");

/* =====================================================
   GENERATE RECEIPT PDF (PAID VOUCHER ONLY)
===================================================== */
exports.generateReceipt = async (req, res) => {
  try {
    const { voucher_no } = req.params;

    /* =====================================
       FETCH PAID VOUCHER + PAYMENT DETAILS
    ===================================== */
    const [[data]] = await db.promise().query(
      `SELECT 
         fv.voucher_no,
         fv.fee_month,
         fv.amount AS total_fee,
         s.name AS student_name,
         p.paid_amount,
         p.method,
         p.reference,
         p.paid_at
       FROM fee_vouchers fv
       JOIN students s ON s.id = fv.student_id
       JOIN payments p ON p.voucher_no = fv.voucher_no
       WHERE fv.voucher_no = ? AND fv.status = 'paid'`,
      [voucher_no]
    );

    if (!data) {
      return res.status(404).json({
        message: "Receipt available only for PAID vouchers",
      });
    }

    /* =====================================
       PDF CONFIG
    ===================================== */
    const doc = new PDFDocument({ size: "A4", margin: 50 });

    res.setHeader("Content-Type", "application/pdf");
    res.setHeader(
      "Content-Disposition",
      `attachment; filename=receipt-${voucher_no}.pdf`
    );

    doc.pipe(res);

    /* =====================================
       HEADER
    ===================================== */
    doc
      .fontSize(20)
      .text("AL MUSTAFA ACADEMY", { align: "center" })
      .moveDown(0.3);

    doc
      .fontSize(10)
      .text("Official Fee Payment Receipt", { align: "center" })
      .moveDown(2);

    /* =====================================
       RECEIPT INFO
    ===================================== */
    doc.fontSize(12);

    doc.text(`Receipt No: ${data.voucher_no}`);
    doc.text(`Student Name: ${data.student_name}`);
    doc.text(`Fee Month: ${data.fee_month}`);
    doc.text(`Payment Date: ${new Date(data.paid_at).toDateString()}`);
    doc.moveDown();

    /* =====================================
       PAYMENT DETAILS BOX
    ===================================== */
    const startY = doc.y;
    doc.rect(50, startY, 500, 110).stroke();
    doc.moveDown(0.7);

    doc.text(`Total Fee: Rs ${data.total_fee}`);
    doc.text(`Paid Amount: Rs ${data.paid_amount}`);
    doc.text(`Payment Method: ${data.method}`);
    doc.text(`Reference No: ${data.reference || "N/A"}`);
    doc.moveDown(2);

    /* =====================================
       STATUS
    ===================================== */
    doc
      .fontSize(14)
      .fillColor("green")
      .text("STATUS: PAID", { align: "center" })
      .fillColor("black")
      .moveDown(2);

    /* =====================================
       FOOTER
    ===================================== */
    doc
      .fontSize(10)
      .text(
        "This is a system generated receipt and does not require a signature.",
        { align: "center" }
      )
      .moveDown(0.5);

    doc.text("Thank you for your payment.", { align: "center" });

    doc.end();
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Receipt generation failed" });
  }
};
