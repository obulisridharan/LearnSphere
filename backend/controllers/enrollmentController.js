
const Enrollment = require("../models/Enrollment");
const Course = require("../models/Course");

// Enroll student in a course
const enrollCourse = async (req, res) => {
  try {
    const { courseId } = req.body;

    if (!courseId) {
      return res.status(400).json({
        message: "Course ID is required.",
      });
    }

    const course = await Course.findById(courseId);

    if (!course || course.status !== "Approved") {
      return res.status(404).json({
        message: "Approved course not found.",
      });
    }

    const existingEnrollment = await Enrollment.findOne({
      student: req.user.id,
      course: courseId,
    });

    if (existingEnrollment) {
      return res.status(400).json({
        message: "You are already enrolled in this course.",
      });
    }

    const enrollment = await Enrollment.create({
      student: req.user.id,
      course: courseId,
    });

    res.status(201).json({
      message: "Course enrollment successful!",
      enrollment,
    });
  } catch (error) {
    res.status(500).json({
      message: "Enrollment failed.",
      error: error.message,
    });
  }
};

// Get courses enrolled by the logged-in student
const getMyEnrollments = async (req, res) => {
  try {
    const enrollments = await Enrollment.find({
      student: req.user.id,
    }).populate("course").sort({ createdAt: -1 });

    res.status(200).json(enrollments);
  } catch (error) {
    res.status(500).json({
      message: "Unable to fetch enrolled courses.",
      error: error.message,
    });
  }
};
// Mark a lesson as completed
const completeLesson = async (req, res) => {
  try {
    const { enrollmentId, lessonId } = req.params;

    const enrollment = await Enrollment.findOne({
      _id: enrollmentId,
      student: req.user.id,
    }).populate("course");

    if (!enrollment || !enrollment.course) {
      return res.status(404).json({
        message: "Enrollment or course not found.",
      });
    }

    const lessonExists = enrollment.course.lessons.some(
      (lesson) => lesson._id.toString() === lessonId
    );

    if (!lessonExists) {
      return res.status(404).json({
        message: "Lesson not found.",
      });
    }

    if (!enrollment.completedLessons.some(
      (id) => id.toString() === lessonId
    )) {
      enrollment.completedLessons.push(lessonId);
    }

    const totalLessons = enrollment.course.lessons.length;
    const completedCount = enrollment.completedLessons.length;

    enrollment.progress =
      totalLessons === 0
        ? 0
        : Math.round((completedCount / totalLessons) * 100);

    if (totalLessons > 0 && completedCount === totalLessons) {
      enrollment.status = "Completed";
    }

    await enrollment.save();

    res.status(200).json({
      message: "Lesson marked as completed!",
      progress: enrollment.progress,
      status: enrollment.status,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to complete lesson.",
      error: error.message,
    });
  }
};


module.exports = {
  enrollCourse,
  getMyEnrollments,
  completeLesson,
};
