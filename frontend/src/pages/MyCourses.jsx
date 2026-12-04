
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

function MyCourses() {
  const user = JSON.parse(localStorage.getItem("user") || "{}");

  const [enrollments, setEnrollments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchMyCourses = async () => {
      try {
        const token = localStorage.getItem("token");

        const response = await API.get("/enrollments/my-courses", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        setEnrollments(response.data);
      } catch (err) {
        setError(
          err.response?.data?.message || "Unable to load your courses."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchMyCourses();
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    window.location.href = "/login";
  };

  const averageProgress =
    enrollments.length > 0
      ? Math.round(
          enrollments.reduce(
            (total, item) => total + item.progress,
            0
          ) / enrollments.length
        )
      : 0;

  const completedCourses = enrollments.filter(
    (item) => item.status === "Completed"
  ).length;

  return (
    <div className="dashboard-container">
      <aside className="dashboard-sidebar">
        <h2 className="dashboard-logo">
          <BookOpen size={25} /> LearnSphere
        </h2>

        <nav>
          <Link to="/student-dashboard">
            <LayoutDashboard size={19} /> Dashboard
          </Link>

          <Link to="/courses">
            <GraduationCap size={19} /> Browse Courses
          </Link>

          <Link to="/my-courses" className="active">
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
            <h1>My Courses</h1>
            <p>Manage and continue your enrolled courses.</p>
          </div>

          <div className="dashboard-user">
            <User size={20} />
            <span>{user.name || "Student"}</span>
          </div>
        </header>

        <section className="dashboard-stats">
          <div className="stat-card">
            <BookOpen size={28} />
            <h3>{enrollments.length}</h3>
            <p>Enrolled Courses</p>
          </div>

          <div className="stat-card">
            <TrendingUp size={28} />
            <h3>{averageProgress}%</h3>
            <p>Average Progress</p>
          </div>

          <div className="stat-card">
            <GraduationCap size={28} />
            <h3>{completedCourses}</h3>
            <p>Completed Courses</p>
          </div>
        </section>

        <section className="my-learning-section">
          <div className="section-heading">
            <h2>My Learning</h2>
            <Link to="/student-dashboard">Browse More Courses</Link>
          </div>

          {loading && <p>Loading your enrolled courses...</p>}

          {error && <p className="error-message">{error}</p>}

          {!loading && !error && enrollments.length === 0 && (
            <p>You haven't enrolled in any courses yet.</p>
          )}

          {!loading && !error && enrollments.length > 0 && (
            <div className="dashboard-course-grid">
              {enrollments.map((item) => (
                <div className="dashboard-course-card" key={item._id}>
                  <div
                    className="course-icon"
                    style={{ background: "#4f46e5" }}
                  >
                    <BookOpen size={30} />
                  </div>

                  <h3>{item.course?.title || "Course unavailable"}</h3>

                  <p>
                    Instructor: {item.course?.instructor?.name || "Instructor"}
                  </p>

                  <p>Category: {item.course?.category || "N/A"}</p>

                  <p>Duration: {item.course?.duration || "N/A"}</p>

                  <div className="progress-info">
                    <span>Progress</span>
                    <strong>{item.progress}%</strong>
                  </div>

                  <div className="progress-bar">
                    <div
                      style={{
                        width: `${item.progress}%`,
                        background: "#4f46e5",
                      }}
                    />
                  </div>

                  <p>Status: {item.status}</p>
                  <Link
  to={`/learn/${item._id}`}
  className="continue-button"
  style={{
    display: "inline-block",
    textDecoration: "none",
    textAlign: "center",
    marginTop: "12px",
  }}
>
  Start Learning
</Link>
                </div>
              ))}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}

export default MyCourses;
