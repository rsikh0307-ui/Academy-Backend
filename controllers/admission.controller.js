const db = require("../config/db");

exports.createAdmission = async (req, res) => {
  try {

    const {
      studentName,
      email,
      whatsapp,
      parentName,
      parentPhone,
      course,
      fee,
      voucher
    } = req.body;

    const slip = req.file ? req.file.path : null;

    // STEP 1 — count existing admissions
    const [countResult] = await db.query(
      "SELECT COUNT(*) AS total FROM admissions"
    );

    const nextNumber = countResult[0].total + 1;

    // STEP 2 — generate admission ID
    const admissionId = `ADM-${String(nextNumber).padStart(4, "0")}`;

    // STEP 3 — insert into DB
    await db.query(
      `INSERT INTO admissions
      (admissionId, studentName,email,whatsapp,parentName,parentPhone,course,fee,voucher,slip,status)
      VALUES (?,?,?,?,?,?,?,?,?,?,?)`,
      [
        admissionId,
        studentName,
        email,
        whatsapp,
        parentName,
        parentPhone,
        course,
        fee,
        voucher,
        slip,
        "pending"
      ]
    );

    res.json({
      success: true,
      admissionId,
      message: "Admission submitted successfully"
    });

  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Server error" });
  }
};

exports.getAdmissions = async (req, res) => {
  const [rows] = await db.query(
    "SELECT * FROM admissions ORDER BY id DESC"
  );
  res.json(rows);
};

exports.updateStatus = async (req, res) => {
  const { status, adminNote } = req.body;
  const { id } = req.params;

  await db.query(
    "UPDATE admissions SET status=?, adminNote=? WHERE id=?",
    [status, adminNote || "", id]
  );

  res.json({ message: "Status updated" });
};