const db = require("../config/db");

/* =====================================================
   CREATE COURSE (ADMIN)
===================================================== */
exports.createCourse = async (req, res) => {
  try {
    const { title, description, fee } = req.body;

    if (!title) {
      return res.status(400).json({ message: "Course title required" });
    }

    await db
      .promise()
      .query(
        `INSERT INTO courses (title, description, fee)
         VALUES (?, ?, ?)`,
        [title, description || null, fee || 0]
      );

    res.status(201).json({ message: "Course created successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Create course failed" });
  }
};

/* =====================================================
   GET ALL COURSES (ADMIN)
===================================================== */
exports.getAllCourses = async (req, res) => {
  try {
    const [courses] = await db
      .promise()
      .query(
        `SELECT id, title, description, fee
         FROM courses
         ORDER BY id DESC`
      );

    res.json(courses);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Fetch courses failed" });
  }
};

/* =====================================================
   GET SINGLE COURSE (ADMIN)
===================================================== */
exports.getCourseById = async (req, res) => {
  try {
    const { id } = req.params;

    const [[course]] = await db
      .promise()
      .query(
        `SELECT id, title, description, fee
         FROM courses
         WHERE id = ?`,
        [id]
      );

    if (!course) {
      return res.status(404).json({ message: "Course not found" });
    }

    res.json(course);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Fetch course failed" });
  }
};

/* =====================================================
   UPDATE COURSE (ADMIN)
===================================================== */
exports.updateCourse = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, description, fee } = req.body;

    const [result] = await db
      .promise()
      .query(
        `UPDATE courses
         SET title = ?, description = ?, fee = ?
         WHERE id = ?`,
        [title, description, fee, id]
      );

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Course not found" });
    }

    res.json({ message: "Course updated successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Update course failed" });
  }
};

/* =====================================================
   DELETE COURSE (ADMIN)
===================================================== */
exports.deleteCourse = async (req, res) => {
  try {
    const { id } = req.params;

    const [result] = await db
      .promise()
      .query("DELETE FROM courses WHERE id = ?", [id]);

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Course not found" });
    }

    res.json({ message: "Course deleted successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Delete course failed" });
  }
};
