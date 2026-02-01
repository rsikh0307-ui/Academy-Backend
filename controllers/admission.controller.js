import db from "../config/db.js";

export const createAdmission = async (req, res) => {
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

  const slip = req.file?.path;

  await db.query(
    `INSERT INTO admissions
    (studentName,email,whatsapp,parentName,parentPhone,course,fee,voucher,slip,status)
    VALUES (?,?,?,?,?,?,?,?,?,?)`,
    [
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

  res.json({ message: "Admission submitted" });
};

export const getAdmissions = async (req, res) => {
  const [rows] = await db.query(
    "SELECT * FROM admissions ORDER BY id DESC"
  );
  res.json(rows);
};

export const updateStatus = async (req, res) => {
  const { status, adminNote } = req.body;
  const { id } = req.params;

  await db.query(
    "UPDATE admissions SET status=?, adminNote=? WHERE id=?",
    [status, adminNote || "", id]
  );

  res.json({ message: "Status updated" });
};