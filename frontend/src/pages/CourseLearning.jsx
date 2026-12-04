
import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import {
  BookOpen,
  CheckCircle,
  ArrowLeft,
  GraduationCap,
} from "lucide-react";

import API from "../services/api";
import "./styles/Dashboard.css";

function CourseLearning() {
  const { enrollmentId } = useParams();

  const [enrollment, setEnrollment] = useState(null);
  const [selectedLesson, setSelectedLesson] = useState(null);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const fetchEnrollment = async () => {
    try {
      const token = localStorage.getItem("token");

      const response = await API.get("/enrollments/my-courses", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const currentEnrollment = response.data.find(
        (item) => item._id === enrollmentId
      );

      if (!currentEnrollment) {
        setError("Enrolled course not found.");
        return;
      }

      setEnrollment(currentEnrollment);

      if (currentEnrollment.course?.lessons?.length > 0) {
        setSelectedLesson(currentEnrollment.course.lessons[0]);
      }
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to load course lessons."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEnrollment();
  }, [enrollmentId]);

  const handleCompleteLesson = async () => {
    if (!enrollment || !selectedLesson) return;

    try {
      const token = localStorage.getItem("token");

      const response = await API.patch(
        `/enrollments/${enrollment._id}/lessons/${selectedLesson._id}/complete`,
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setMessage(response.data.message);

      await fetchEnrollment();
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to complete lesson."
      );
    }
  };

  if (loading) {
    return <p>Loading course...</p>;
  }

  if (error && !enrollment) {
    return <p>{error}</p>;
  }

  if (!enrollment) {
    return <p>Course not found.</p>;
  }

  const course = enrollment.course;
  const lessons = course?.lessons || [];
  const completedLessons = enrollment.completedLessons || [];

  const isCompleted = (lessonId) =>
    completedLessons.some((id) => id.toString() === lessonId);

  return (
    <div className="dashboard-container">
      <main className="dashboard-main">
        <Link to="/my-courses" className="course-back-link">
          <ArrowLeft size={18} /> Back to My Courses
        </Link>

        <header className="dashboard-header">
          <div>
            <h1>{course.title}</h1>
            <p>{course.description}</p>
          </div>
        </header>

        <section className="dashboard-stats">
          <div className="stat-card">
            <BookOpen size={28} />
            <h3>{lessons.length}</h3>
            <p>Total Lessons</p>
          </div>

          <div className="stat-card">
            <CheckCircle size={28} />
            <h3>{completedLessons.length}</h3>
            <p>Completed Lessons</p>
          </div>

          <div className="stat-card">
            <GraduationCap size={28} />
            <h3>{enrollment.progress}%</h3>
            <p>Course Progress</p>
          </div>
        </section>

        <section className="my-learning-section">
          <h2>Course Lessons</h2>

          {lessons.length === 0 ? (
            <p>No lessons have been added to this course yet.</p>
          ) : (
            <div className="dashboard-course-grid">
              {lessons.map((lesson, index) => (
                <button
                  key={lesson._id}
                  className="dashboard-course-card"
                  style={{
                    textAlign: "left",
                    cursor: "pointer",
                    border: selectedLesson?._id === lesson._id
                      ? "2px solid #4f46e5"
                      : "1px solid #e2e8f0",
                  }}
                  onClick={() => {
                    setSelectedLesson(lesson);
                    setMessage("");
                    setError("");
                  }}
                >
                  <h3>
                    Lesson {index + 1}: {lesson.title}
                  </h3>

                  <p>
                    {isCompleted(lesson._id)
                      ? "Completed"
                      : "Not completed"}
                  </p>
                </button>
              ))}
            </div>
          )}
        </section>

        {selectedLesson && (
          <section className="my-learning-section">
            <h2>{selectedLesson.title}</h2>

            <p style={{ whiteSpace: "pre-wrap", lineHeight: "1.8" }}>
              {selectedLesson.content}
            </p>

            {isCompleted(selectedLesson._id) ? (
              <p> <CheckCircle size={18} /> Lesson completed!</p>
            ) : (
              <button
                className="continue-button"
                onClick={handleCompleteLesson}
              >
                Mark as Completed
              </button>
            )}

            {message && <p>{message}</p>}
            {error && <p>{error}</p>}
          </section>
        )}
      </main>
    </div>
  );
}

export default CourseLearning;
