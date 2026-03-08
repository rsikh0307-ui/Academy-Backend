const db = require("../config/db");

/* =====================================================
   CREATE TEACHER (ADMIN)
===================================================== */
exports.createTeacher = async (req, res) => {
  try {
    const { name, email, phone, specialization } = req.body;

    if (!name || !email) {
      return res.status(400).json({ message: "Name & email required" });
    }

    await db.promise().query(
      `INSERT INTO teachers (name, email, phone, specialization)
       VALUES (?, ?, ?, ?)`,
      [name, email, phone || null, specialization || null]
    );

    res.status(201).json({ message: "Teacher created successfully" });

  } catch (err) {
    console.error("Create Teacher Error:", err);
    res.status(500).json({ error: "Create teacher failed" });
  }
};


/* =====================================================
   GET ALL TEACHERS (ADMIN)
===================================================== */
exports.getAllTeachers = async (req, res) => {
  try {

    const [teachers] = await db.promise().query(
      `SELECT id, name, email, phone, specialization
       FROM teachers
       ORDER BY id DESC`
    );

    res.json(teachers);

  } catch (err) {
    console.error("Get Teachers Error:", err);
    res.status(500).json({ error: "Fetch teachers failed" });
  }
};


/* =====================================================
   GET SINGLE TEACHER (ADMIN)
===================================================== */
exports.getTeacherById = async (req, res) => {
  try {

    const { id } = req.params;

    const [[teacher]] = await db.promise().query(
      `SELECT id, name, email, phone, specialization
       FROM teachers
       WHERE id = ?`,
      [id]
    );

    if (!teacher) {
      return res.status(404).json({ message: "Teacher not found" });
    }

    res.json(teacher);

  } catch (err) {
    console.error("Get Teacher Error:", err);
    res.status(500).json({ error: "Fetch teacher failed" });
  }
};


/* =====================================================
   UPDATE TEACHER (ADMIN)
===================================================== */
exports.updateTeacher = async (req, res) => {
  try {

    const { id } = req.params;
    const { name, email, phone, specialization } = req.body;

    const [result] = await db.promise().query(
      `UPDATE teachers
       SET name = ?, email = ?, phone = ?, specialization = ?
       WHERE id = ?`,
      [name, email, phone || null, specialization || null, id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Teacher not found" });
    }

    res.json({ message: "Teacher updated successfully" });

  } catch (err) {
    console.error("Update Teacher Error:", err);
    res.status(500).json({ error: "Update teacher failed" });
  }
};


/* =====================================================
   DELETE TEACHER (ADMIN)
===================================================== */
exports.deleteTeacher = async (req, res) => {
  try {

    const { id } = req.params;

    const [result] = await db.promise().query(
      "DELETE FROM teachers WHERE id = ?",
      [id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Teacher not found" });
    }

    res.json({ message: "Teacher deleted successfully" });

  } catch (err) {
    console.error("Delete Teacher Error:", err);
    res.status(500).json({ error: "Delete teacher failed" });
  }
};