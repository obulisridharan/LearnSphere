
import { useEffect, useState } from "react";
import {
  BookOpen,
  LayoutDashboard,
  Users,
  CheckCircle,
  XCircle,
  LogOut,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";
import "./styles/AdminDashboard.css";

function AdminDashboard() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user") || "{}");

  const [courses, setCourses] = useState([]);
  const [users, setUsers] = useState([]);

  const [loading, setLoading] = useState(true);
  const [usersLoading, setUsersLoading] = useState(true);

  const [message, setMessage] = useState("");

  const token = localStorage.getItem("token");

  // Fetch all courses
  const fetchCourses = async () => {
    try {
      const response = await API.get("/courses/admin", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setCourses(response.data);
    } catch (error) {
      setMessage(
        error.response?.data?.message || "Failed to load courses."
      );
    } finally {
      setLoading(false);
    }
  };

  // Fetch all registered users
  const fetchUsers = async () => {
    try {
      const response = await API.get("/users", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setUsers(response.data.users || []);
    } catch (error) {
      setMessage(
        error.response?.data?.message || "Failed to load users."
      );
    } finally {
      setUsersLoading(false);
    }
  };

  useEffect(() => {
    fetchCourses();
    fetchUsers();
  }, []);

  // Approve or reject courses
  const updateStatus = async (courseId, status) => {
    try {
      const response = await API.patch(
        `/courses/${courseId}/status`,
        { status },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setMessage(response.data.message);
      fetchCourses();
    } catch (error) {
      setMessage(
        error.response?.data?.message ||
          "Failed to update course status."
      );
    }
  };

  // Logout
  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  // Course statistics
  const pendingCount = courses.filter(
    (course) => course.status === "Pending"
  ).length;

  const approvedCount = courses.filter(
    (course) => course.status === "Approved"
  ).length;

  const rejectedCount = courses.filter(
    (course) => course.status === "Rejected"
  ).length;

  // User statistics
  const studentCount = users.filter(
    (item) => item.role === "student"
  ).length;

  const instructorCount = users.filter(
    (item) => item.role === "instructor"
  ).length;

  const adminCount = users.filter(
    (item) => item.role === "admin"
  ).length;

  return (
    <div className="admin-container">
      {/* Sidebar */}
      <aside className="admin-sidebar">
        <h2>
          <BookOpen size={24} /> LearnSphere
        </h2>

        <nav>
          <a href="#overview">
            <LayoutDashboard size={19} /> Dashboard
          </a>

          <a href="#courses">
            <BookOpen size={19} /> Manage Courses
          </a>

          <a href="#users">
            <Users size={19} /> Manage Users
          </a>
        </nav>

        <button className="admin-logout" onClick={handleLogout}>
          <LogOut size={19} /> Logout
        </button>
      </aside>

      {/* Main Dashboard */}
      <main className="admin-main">
        <header id="overview">
          <div>
            <h1>Admin Dashboard</h1>
            <p>Welcome back, {user.name || "Admin"}!</p>
          </div>
        </header>

        {/* User Statistics */}
        <h2 className="admin-section-heading">User Overview</h2>

        <section className="admin-stats">
          <div className="admin-stat-card">
            <h3>Total Users</h3>
            <h2>{users.length}</h2>
          </div>

          <div className="admin-stat-card">
            <h3>Students</h3>
            <h2>{studentCount}</h2>
          </div>

          <div className="admin-stat-card">
            <h3>Instructors</h3>
            <h2>{instructorCount}</h2>
          </div>

          <div className="admin-stat-card">
            <h3>Admins</h3>
            <h2>{adminCount}</h2>
          </div>
        </section>

        {/* Course Statistics */}
        <h2 className="admin-section-heading">Course Overview</h2>

        <section className="admin-stats">
          <div className="admin-stat-card">
            <h3>Total Courses</h3>
            <h2>{courses.length}</h2>
          </div>

          <div className="admin-stat-card">
            <h3>Pending Courses</h3>
            <h2>{pendingCount}</h2>
          </div>

          <div className="admin-stat-card">
            <h3>Approved Courses</h3>
            <h2>{approvedCount}</h2>
          </div>

          <div className="admin-stat-card">
            <h3>Rejected Courses</h3>
            <h2>{rejectedCount}</h2>
          </div>
        </section>

        {message && (
          <p className="admin-message">{message}</p>
        )}

        {/* User Management */}
        <section className="admin-users" id="users">
          <h2>
            <Users size={23} /> User Management
          </h2>

          {usersLoading ? (
            <p>Loading users...</p>
          ) : users.length === 0 ? (
            <p>No registered users found.</p>
          ) : (
            <div className="admin-table-wrapper">
              <table className="admin-users-table">
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Role</th>
                    <th>Registration Date</th>
                  </tr>
                </thead>

                <tbody>
                  {users.map((item) => (
                    <tr key={item._id}>
                      <td>{item.name}</td>
                      <td>{item.email}</td>
                      <td>
                        <span className={`user-role ${item.role}`}>
                          {item.role}
                        </span>
                      </td>
                      <td>
                        {item.createdAt
                          ? new Date(item.createdAt).toLocaleDateString()
                          : "N/A"}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>

        {/* Course Management */}
        <section className="admin-courses" id="courses">
          <h2>Course Management</h2>

          {loading ? (
            <p>Loading courses...</p>
          ) : courses.length === 0 ? (
            <p>No courses submitted yet.</p>
          ) : (
            <div className="admin-course-list">
              {courses.map((course) => (
                <div className="admin-course-card" key={course._id}>
                  <h3>{course.title}</h3>

                  <p>{course.description}</p>

                  <p>
                    <strong>Instructor:</strong>{" "}
                    {course.instructor?.name || "Unknown"}
                  </p>

                  <p>
                    <strong>Category:</strong> {course.category}
                  </p>

                  <p>
                    <strong>Level:</strong> {course.level}
                  </p>

                  <p>
                    <strong>Duration:</strong> {course.duration}
                  </p>

                  <p>
                    <strong>Status:</strong> {course.status}
                  </p>

                  {course.status === "Pending" && (
                    <div className="admin-course-actions">
                      <button
                        onClick={() =>
                          updateStatus(course._id, "Approved")
                        }
                      >
                        <CheckCircle size={17} /> Approve
                      </button>

                      <button
                        onClick={() =>
                          updateStatus(course._id, "Rejected")
                        }
                      >
                        <XCircle size={17} /> Reject
                      </button>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}

export default AdminDashboard;
