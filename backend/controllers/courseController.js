
const Course = require("../models/Course");

// Create a new course
const createCourse = async (req, res) => {
  try {
    const {
      title,
      description,
      category,
      level,
      duration,
      lessons,
    } = req.body;

    if (!title || !description || !category || !duration) {
      return res.status(400).json({
        message: "Please provide all required course details.",
      });
    }

    const course = await Course.create({
      title,
      description,
      category,
      level,
      duration,
      lessons: lessons || [],
      instructor: req.user.id,
    });

    res.status(201).json({
      message: "Course created successfully. Waiting for admin approval.",
      course,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to create course.",
      error: error.message,
    });
  }
};

// Get all approved courses
const getApprovedCourses = async (req, res) => {
  try {
    const courses = await Course.find({
      status: "Approved",
    }).populate("instructor", "name email");

    res.status(200).json(courses);
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch courses.",
      error: error.message,
    });
  }
};

// Get courses created by logged-in instructor
const getInstructorCourses = async (req, res) => {
  try {
    const courses = await Course.find({
      instructor: req.user.id,
    });

    res.status(200).json(courses);
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch instructor courses.",
      error: error.message,
    });
  }
};

// Admin: Get all courses
const getAllCourses = async (req, res) => {
  try {
    const courses = await Course.find()
      .populate("instructor", "name email")
      .sort({ createdAt: -1 });

    res.status(200).json(courses);
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch all courses.",
      error: error.message,
    });
  }
};

// Admin: Update course status
const updateCourseStatus = async (req, res) => {
  try {
    const { status } = req.body;

    if (!["Approved", "Rejected"].includes(status)) {
      return res.status(400).json({
        message: "Invalid course status.",
      });
    }

    const course = await Course.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true, runValidators: true }
    );

    if (!course) {
      return res.status(404).json({
        message: "Course not found.",
      });
    }

    res.status(200).json({
      message: `Course ${status.toLowerCase()} successfully.`,
      course,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to update course status.",
      error: error.message,
    });
  }
};

module.exports = {
  createCourse,
  getApprovedCourses,
  getInstructorCourses,
  getAllCourses,
  updateCourseStatus,
};
