
import { useEffect, useState } from "react";
import {
  BookOpen,
  LayoutDashboard,
  PlusCircle,
  LogOut,
  X,
  Trash2,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";
import "./styles/InstructorDashboard.css";

function InstructorDashboard() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user") || "{}");

  const [showForm, setShowForm] = useState(false);
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const initialFormData = {
    title: "",
    description: "",
    category: "",
    level: "Beginner",
    duration: "",
    lessons: [
      {
        title: "",
        content: "",
      },
    ],
  };

  const [formData, setFormData] = useState(initialFormData);

  // Fetch instructor courses
  const fetchCourses = async () => {
    try {
      const token = localStorage.getItem("token");

      const response = await API.get("/courses/instructor", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setCourses(response.data);
    } catch (error) {
      console.error("Failed to load courses:", error);
    }
  };

  useEffect(() => {
    fetchCourses();
  }, []);

  // Handle normal form input changes
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // Handle lesson input changes
  const handleLessonChange = (index, field, value) => {
    const updatedLessons = [...formData.lessons];

    updatedLessons[index] = {
      ...updatedLessons[index],
      [field]: value,
    };

    setFormData({
      ...formData,
      lessons: updatedLessons,
    });
  };

  // Add a new lesson
  const addLesson = () => {
    setFormData({
      ...formData,
      lessons: [
        ...formData.lessons,
        {
          title: "",
          content: "",
        },
      ],
    });
  };

  // Remove a lesson
  const removeLesson = (index) => {
    if (formData.lessons.length === 1) {
      setMessage("A course must have at least one lesson.");
      return;
    }

    setFormData({
      ...formData,
      lessons: formData.lessons.filter((_, i) => i !== index),
    });
  };

  // Create a new course
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      const token = localStorage.getItem("token");

      if (!token) {
        setMessage("Please login again as an instructor.");
        navigate("/login");
        return;
      }

      const validLessons = formData.lessons.filter(
        (lesson) =>
          lesson.title.trim() && lesson.content.trim()
      );

      if (validLessons.length !== formData.lessons.length) {
        setMessage("Please enter both title and content for every lesson.");
        setLoading(false);
        return;
      }

      const courseData = {
        ...formData,
        lessons: validLessons,
      };

      const response = await API.post("/courses", courseData, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setMessage(response.data.message);
      setFormData(initialFormData);
      setShowForm(false);

      await fetchCourses();
    } catch (error) {
      setMessage(
        error.response?.data?.message ||
          "Unable to create course. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  // Logout
  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <div className="instructor-container">
      <aside className="instructor-sidebar">
        <h2>
          <BookOpen size={24} /> LearnSphere
        </h2>

        <nav>
          <a href="/instructor-dashboard">
            <LayoutDashboard size={19} /> Dashboard
          </a>

          <a href="#courses">
            <BookOpen size={19} /> My Courses
          </a>

          <button onClick={() => setShowForm(true)}>
            <PlusCircle size={19} /> Create Course
          </button>
        </nav>

        <button
          className="instructor-logout"
          onClick={handleLogout}
        >
          <LogOut size={19} /> Logout
        </button>
      </aside>

      <main className="instructor-main">
        <header>
          <div>
            <h1>Instructor Dashboard</h1>
            <p>Welcome back, {user.name || "Instructor"}!</p>
          </div>
        </header>

        <section className="instructor-welcome">
          <h2>Share Your Knowledge</h2>
          <p>Create courses and help students learn new skills.</p>

          <button onClick={() => setShowForm(true)}>
            <PlusCircle size={18} /> Create New Course
          </button>
        </section>

        {message && (
          <p className="instructor-message">{message}</p>
        )}

        {showForm && (
          <section className="instructor-course-form">
            <div className="form-heading">
              <h2>Create a New Course</h2>

              <button
                type="button"
                className="close-form"
                onClick={() => setShowForm(false)}
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSubmit}>
              <label>Course Title</label>
              <input
                type="text"
                name="title"
                placeholder="Enter course title"
                value={formData.title}
                onChange={handleChange}
                required
              />

              <label>Description</label>
              <textarea
                name="description"
                placeholder="Describe your course"
                value={formData.description}
                onChange={handleChange}
                required
              />

              <label>Category</label>
              <select
                name="category"
                value={formData.category}
                onChange={handleChange}
                required
              >
                <option value="">Select Category</option>
                <option value="Programming">Programming</option>
                <option value="Web Development">Web Development</option>
                <option value="Database">Database</option>
                <option value="Data Science">Data Science</option>
                <option value="Other">Other</option>
              </select>

              <label>Course Level</label>
              <select
                name="level"
                value={formData.level}
                onChange={handleChange}
              >
                <option value="Beginner">Beginner</option>
                <option value="Intermediate">Intermediate</option>
                <option value="Advanced">Advanced</option>
              </select>

              <label>Duration</label>
              <input
                type="text"
                name="duration"
                placeholder="Example: 6 weeks"
                value={formData.duration}
                onChange={handleChange}
                required
              />

              <h3 className="lesson-heading">Course Lessons</h3>

              {formData.lessons.map((lesson, index) => (
                <div className="lesson-form-card" key={index}>
                  <div className="lesson-form-header">
                    <h4>Lesson {index + 1}</h4>

                    <button
                      type="button"
                      className="remove-lesson-button"
                      onClick={() => removeLesson(index)}
                    >
                      <Trash2 size={17} /> Remove
                    </button>
                  </div>

                  <label>Lesson Title</label>
                  <input
                    type="text"
                    placeholder="Example: Introduction to Java"
                    value={lesson.title}
                    onChange={(e) =>
                      handleLessonChange(
                        index,
                        "title",
                        e.target.value
                      )
                    }
                    required
                  />

                  <label>Lesson Content</label>
                  <textarea
                    placeholder="Enter lesson explanation or learning material"
                    value={lesson.content}
                    onChange={(e) =>
                      handleLessonChange(
                        index,
                        "content",
                        e.target.value
                      )
                    }
                    required
                  />
                </div>
              ))}

              <button
                type="button"
                className="add-lesson-button"
                onClick={addLesson}
              >
                <PlusCircle size={18} /> Add Another Lesson
              </button>

              <button type="submit" disabled={loading}>
                {loading ? "Creating..." : "Submit Course"}
              </button>
            </form>
          </section>
        )}

        <section className="instructor-courses" id="courses">
          <h2>My Courses</h2>

          {courses.length === 0 ? (
            <p>You haven't created any courses yet.</p>
          ) : (
            <div className="instructor-course-list">
              {courses.map((course) => (
                <div
                  className="instructor-course-item"
                  key={course._id}
                >
                  <h3>{course.title}</h3>
                  <p>{course.description}</p>
                  <p>Category: {course.category}</p>
                  <p>Level: {course.level}</p>
                  <p>Duration: {course.duration}</p>
                  <p>Lessons: {course.lessons?.length || 0}</p>
                  <strong>Status: {course.status}</strong>
                </div>
              ))}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}

export default InstructorDashboard;
