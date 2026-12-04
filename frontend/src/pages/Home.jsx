
import Navbar from "../components/navbar";
import { BookOpen, Code, Palette, BarChart3, Clock, Users } from "lucide-react";

function Home() {
  const courses = [
    {
      title: "Web Development",
      description: "Learn HTML, CSS, JavaScript and build your first website.",
      category: "Development",
      duration: "8 Weeks",
      students: "120 Students",
      icon: <Code size={30} />
    },
    {
      title: "UI/UX Design Basics",
      description: "Understand design principles and create user-friendly interfaces.",
      category: "Design",
      duration: "6 Weeks",
      students: "85 Students",
      icon: <Palette size={30} />
    },
    {
      title: "Data Analytics",
      description: "Learn the basics of data analysis and visualization.",
      category: "Business",
      duration: "7 Weeks",
      students: "95 Students",
      icon: <BarChart3 size={30} />
    }
  ];

  return (
    <>
      <Navbar />

      <section className="hero">
        <div className="hero-content">
          <p className="welcome-text">WELCOME TO LEARNSPHERE</p>
          <h1>Learn New Skills.<br />Build Your Future.</h1>
          <p className="hero-description">
            Explore online courses, learn at your own pace, and improve
            your skills with LearnSphere.
          </p>

          <a href="#courses" className="primary-btn">
            Explore Courses
          </a>
        </div>

        <div className="hero-image">
          <BookOpen size={110} strokeWidth={1.2} />
          <h3>Keep Learning, Keep Growing</h3>
          <p>Your learning journey starts here.</p>
        </div>
      </section>

      <section className="courses-section" id="courses">
        <div className="section-heading">
          <p>OUR COURSES</p>
          <h2>Popular Courses</h2>
          <span>Choose a course and start learning something new.</span>
        </div>

        <div className="course-container">
          {courses.map((course, index) => (
            <div className="course-card" key={index}>
              <div className="course-icon">{course.icon}</div>
              <span className="course-category">{course.category}</span>
              <h3>{course.title}</h3>
              <p>{course.description}</p>

              <div className="course-details">
                <span><Clock size={15} /> {course.duration}</span>
                <span><Users size={15} /> {course.students}</span>
              </div>

              <a href="/login" className="course-link">View Course →</a>
            </div>
          ))}
        </div>
      </section>

      <section className="about-section" id="about">
        <h2>About LearnSphere</h2>
        <p>
          LearnSphere is an online learning platform where students can
          explore courses and improve their knowledge. Instructors can
          share their courses and help students learn new skills.
        </p>
      </section>

      <footer className="footer">
        <h3>LearnSphere</h3>
        <p>Learning made simple.</p>
        <p>© 2026 LearnSphere. All rights reserved.</p>
      </footer>
    </>
  );
}

export default Home;
