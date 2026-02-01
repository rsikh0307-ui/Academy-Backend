const db = require("../config/db");

/* =====================================================
   CREATE STUDENT (ADMIN)
===================================================== */
exports.createStudent = async (req, res) => {
  try {
    const { name, email, phone, course_id } = req.body;

    if (!name || !email) {
      return res.status(400).json({ message: "Name & email required" });
    }

    await db
      .promise()
      .query(
        "INSERT INTO students (name, email, phone, course_id) VALUES (?, ?, ?, ?)",
        [name, email, phone || null, course_id || null]
      );

    res.status(201).json({ message: "Student created successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Create student failed" });
  }
};

/* =====================================================
   GET ALL STUDENTS (ADMIN)
===================================================== */
exports.getAllStudents = async (req, res) => {
  try {
    const [students] = await db
      .promise()
      .query(
        `SELECT s.id, s.name, s.email, s.phone, c.title AS course
         FROM students s
         LEFT JOIN courses c ON s.course_id = c.id
         ORDER BY s.id DESC`
      );

    res.json(students);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Fetch students failed" });
  }
};

/* =====================================================
   GET SINGLE STUDENT (ADMIN)
===================================================== */
exports.getStudentById = async (req, res) => {
  try {
    const { id } = req.params;

    const [[student]] = await db
      .promise()
      .query(
        `SELECT s.id, s.name, s.email, s.phone, s.course_id
         FROM students s
         WHERE s.id = ?`,
        [id]
      );

    if (!student) {
      return res.status(404).json({ message: "Student not found" });
    }

    res.json(student);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Fetch student failed" });
  }
};

/* =====================================================
   UPDATE STUDENT (ADMIN)
===================================================== */
exports.updateStudent = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, email, phone, course_id } = req.body;

    const [result] = await db
      .promise()
      .query(
        `UPDATE students
         SET name = ?, email = ?, phone = ?, course_id = ?
         WHERE id = ?`,
        [name, email, phone, course_id, id]
      );

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Student not found" });
    }

    res.json({ message: "Student updated successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Update student failed" });
  }
};

/* =====================================================
   DELETE STUDENT (ADMIN)
===================================================== */
exports.deleteStudent = async (req, res) => {
  try {
    const { id } = req.params;

    const [result] = await db
      .promise()
      .query("DELETE FROM students WHERE id = ?", [id]);

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Student not found" });
    }

    res.json({ message: "Student deleted successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Delete student failed" });
  }
};