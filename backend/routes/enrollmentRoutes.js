
const express = require("express");
const router = express.Router();

const {
  enrollCourse,
  getMyEnrollments,
  completeLesson,
} = require("../controllers/enrollmentController");

const { protect, authorize } = require("../middleware/authMiddleware");

// Student enrolls in a course
router.post("/", protect, authorize("student"), enrollCourse);

// Get logged-in student's enrolled courses
router.get(
  "/my-courses",
  protect,
  authorize("student"),
  getMyEnrollments
);

// Mark a lesson as completed
router.patch(
  "/:enrollmentId/lessons/:lessonId/complete",
  protect,
  authorize("student"),
  completeLesson
);

module.exports = router;
