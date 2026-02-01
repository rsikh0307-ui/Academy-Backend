const express = require("express");
const router = express.Router();

const student = require("../controllers/student.controller");
const { verifyToken, adminOnly } = require("../middleware/auth.middleware");

/*
  STUDENTS CRUD (ADMIN ONLY)
*/

router.post("/", verifyToken, adminOnly, student.createStudent);
router.get("/", verifyToken, adminOnly, student.getAllStudents);
router.get("/:id", verifyToken, adminOnly, student.getStudentById);
router.put("/:id", verifyToken, adminOnly, student.updateStudent);
router.delete("/:id", verifyToken, adminOnly, student.deleteStudent);

module.exports = router;