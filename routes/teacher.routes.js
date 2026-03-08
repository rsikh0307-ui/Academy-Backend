const express = require("express");
const router = express.Router();

const teacher = require("../controllers/teacher.controller");
const { verifyToken, adminOnly } = require("../middleware/auth.middleware");

/*
=====================================================
   TEACHERS CRUD (ADMIN ONLY)
=====================================================
*/

router.post("/", verifyToken, adminOnly, teacher.createTeacher);

router.get("/", verifyToken, adminOnly, teacher.getAllTeachers);

router.get("/:id", verifyToken, adminOnly, teacher.getTeacherById);

router.put("/:id", verifyToken, adminOnly, teacher.updateTeacher);

router.delete("/:id", verifyToken, adminOnly, teacher.deleteTeacher);

module.exports = router;