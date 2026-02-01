const express = require("express");
const router = express.Router();

const course = require("../controllers/course.controller");
const { verifyToken, adminOnly } = require("../middleware/auth.middleware");

/*
  COURSES CRUD (ADMIN ONLY)
*/

router.post("/", verifyToken, adminOnly, course.createCourse);
router.get("/", verifyToken, adminOnly, course.getAllCourses);
router.get("/:id", verifyToken, adminOnly, course.getCourseById);
router.put("/:id", verifyToken, adminOnly, course.updateCourse);
router.delete("/:id", verifyToken, adminOnly, course.deleteCourse);

module.exports = router;
