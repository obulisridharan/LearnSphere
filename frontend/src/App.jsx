
import { BrowserRouter, Routes, Route } from "react-router-dom";
import AdminDashboard from "./pages/AdminDashboard";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import StudentDashboard from "./pages/StudentDashboard";
import InstructorDashboard from "./pages/InstructorDashboard";
import MyCourses from "./pages/MyCourses";
import CourseLearning from "./pages/CourseLearning";
import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
         <Route path="/admin-dashboard" element={<AdminDashboard />} />
        <Route
          path="/student-dashboard"
          element={<StudentDashboard />}
        />
        <Route path="/my-courses" element={<MyCourses />} />

        <Route
          path="/instructor-dashboard"
          element={<InstructorDashboard />}
        />
        <Route
  path="/learn/:enrollmentId"
  element={<CourseLearning />}
/>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
