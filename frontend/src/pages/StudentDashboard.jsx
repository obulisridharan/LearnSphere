
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  BookOpen,
  LayoutDashboard,
  GraduationCap,
  User,
  LogOut,
  TrendingUp,
} from "lucide-react";

import API from "../services/api";
import "./styles/Dashboard.css";

function StudentDashboard() {
  const user = JSON.parse(localStorage.getItem("user") || "{}");

  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const response = await API.get("/courses");
        setCourses(response.data);
      } catch (err) {
        setError(
          err.response?.data?.message || "Unable to load courses."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchCourses();
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    window.location.href = "/login";
  };
  const handleEnroll = async (courseId) => {
  try {
    const token = localStorage.getItem("token");

    const response = await API.post(
      "/enrollments",
      { courseId },
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    alert(response.data.message);
  } catch (error) {
    alert(
      error.response?.data?.message ||
        "Enrollment failed. Please try again."
    );
  }
};
  return (
    <div className="dashboard-container">
      <aside className="dashboard-sidebar">
        <h2 className="dashboard-logo">
          <BookOpen size={25} /> LearnSphere
        </h2>

        <nav>
          <Link to="/student-dashboard" className="active">
            <LayoutDashboard size={19} /> Dashboard
          </Link>

          <Link to="/courses">
            <GraduationCap size={19} /> Browse Courses
          </Link>

          <Link to="/my-courses">
            <BookOpen size={19} /> My Courses
          </Link>

          <Link to="/profile">
            <User size={19} /> My Profile
          </Link>
        </nav>

        <button className="dashboard-logout" onClick={handleLogout}>
          <LogOut size={19} /> Logout
        </button>
      </aside>

      <main className="dashboard-main">
        <header className="dashboard-header">
          <div>
            <h1>Student Dashboard</h1>
            <p>Welcome back! Continue your learning journey.</p>
          </div>

          <div className="dashboard-user">
            <User size={20} />
            <span>{user.name || "Student"}</span>
          </div>
        </header>

        <section className="welcome-banner">
          <div>
            <h2>Hello, {user.name || "Student"}! 👋</h2>
            <p>Keep learning, keep growing. Your future starts here.</p>
          </div>
          <GraduationCap size={75} />
        </section>

        <section className="dashboard-stats">
          <div className="stat-card">
            <BookOpen size={28} />
            <h3>{courses.length}</h3>
            <p>Available Courses</p>
          </div>

          <div className="stat-card">
            <TrendingUp size={28} />
            <h3>0%</h3>
            <p>Learning Progress</p>
          </div>

          <div className="stat-card">
            <GraduationCap size={28} />
            <h3>0</h3>
            <p>Completed Courses</p>
          </div>
        </section>

        <section className="my-learning-section">
          <div className="section-heading">
            <h2>Available Courses</h2>
            <Link to="/courses">Explore Courses</Link>
          </div>

          {loading && <p>Loading approved courses...</p>}

          {error && <p className="error-message">{error}</p>}

          {!loading && !error && courses.length === 0 && (
            <p>No approved courses are available yet. Please check again later.</p>
          )}

          {!loading && !error && courses.length > 0 && (
            <div className="dashboard-course-grid">
              {courses.map((course) => (
                <div className="dashboard-course-card" key={course._id}>
                  <div
                    className="course-icon"
                    style={{ background: "#4f46e5" }}
                  >
                    <BookOpen size={30} />
                  </div>

                  <h3>{course.title}</h3>

                  <p>
                    Instructor: {course.instructor?.name || "Instructor"}
                  </p>

                  <p>Category: {course.category}</p>
                  <p>Level: {course.level}</p>
                  <p>Duration: {course.duration}</p>

                  <p className="course-status">
                    Status: {course.status}
                  </p>

                  <button
                    className="continue-button"
                   onClick={() => handleEnroll(course._id)}
>
                    Enroll Now
                  </button>
                </div>
              ))}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}

export default StudentDashboard;
