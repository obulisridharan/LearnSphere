
const express = require("express");
const router = express.Router();

const {
  createCourse,
  getApprovedCourses,
  getInstructorCourses,
  getAllCourses,
  updateCourseStatus,
} = require("../controllers/courseController");

const {
  protect,
  authorize,
} = require("../middleware/authMiddleware");

// Students can view approved courses
router.get("/", getApprovedCourses);

// Admin can view all courses
router.get(
  "/admin",
  protect,
  authorize("admin"),
  getAllCourses
);

// Admin can approve or reject courses
router.patch(
  "/:id/status",
  protect,
  authorize("admin"),
  updateCourseStatus
);

// Instructors can create courses
router.post(
  "/",
  protect,
  authorize("instructor"),
  createCourse
);

// Instructors can view their own courses
router.get(
  "/instructor",
  protect,
  authorize("instructor"),
  getInstructorCourses
);

module.exports = router;
