const PDFDocument = require("pdfkit");

/* =====================================================
   GENERATE ATTENDANCE PDF
===================================================== */
exports.generateAttendancePDF = (res, title, rows) => {
  const doc = new PDFDocument({ margin: 40 });

  res.setHeader("Content-Type", "application/pdf");
  res.setHeader(
    "Content-Disposition",
    `attachment; filename="${title.replace(/\s+/g, "_")}.pdf"`
  );

  doc.pipe(res);

  // Title
  doc.fontSize(18).text(title, { align: "center" });
  doc.moveDown();

  // Table Header
  doc.fontSize(12);
  doc.text("Student", 50);
  doc.text("Status", 250);
  doc.text("Late (min)", 350);
  doc.text("Date", 450);
  doc.moveDown();

  doc.moveTo(40, doc.y).lineTo(550, doc.y).stroke();
  doc.moveDown(0.5);

  // Rows
  rows.forEach(r => {
    doc.text(r.student, 50);
    doc.text(r.status, 250);
    doc.text(String(r.late_minutes), 350);
    doc.text(r.date, 450);
    doc.moveDown();
  });

  doc.end();
};