
import { Link } from "react-router-dom";
import { BookOpen } from "lucide-react";
import "./navbar.css";

function Navbar() {
  return (
    <nav className="navbar">
      <Link to="/" className="logo">
        <BookOpen size={27} />
        <span>LearnSphere</span>
      </Link>

      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/courses">Courses</Link>
        <a href="#about">About</a>
      </div>

      <div className="nav-buttons">
        <Link to="/login" className="login-btn">Login</Link>
        <Link to="/register" className="signup-btn">Sign Up</Link>
      </div>
    </nav>
  );
}

export default Navbar;
