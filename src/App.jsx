import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import AdminDashboard from "./pages/AdminDashboard";
import InstructorDashboard from "./pages/InstructorDashboard";
import InstructorCreateCourse from "./pages/InstructorCreateCourse";
import InstructorSidebar from "./components/InstructorSidebar";
import StudentDashboard from "./pages/StudentDashboard";
import ProtectedRoute from "./components/ProtectedRoute";
import Courses from "./pages/Course";
import EditCourse from "./pages/EditCourse";
import CoursePlayer from "./pages/CoursePlayer";
function App() {
  return (
    <Routes>
      {/* Public Routes */}
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/course" element={<Courses />} />
      <Route path="/edit-course/:id" element={<EditCourse />} />
<Route path="/course-player/:courseId" element={<CoursePlayer />} />
      <Route
  path="/instructor-dashboard"
  element={
    <div className="flex">
      <InstructorSidebar />
      <InstructorDashboard />
    </div>
  }
/>

<Route
  path="/instructor-create"
  element={
    <div className="flex">
      <InstructorSidebar />
      <InstructorCreateCourse />
    </div>
  }
/>

      {/* Protected Routes */}
      <Route
        path="/admin-dashboard"
        element={
          <ProtectedRoute allowedRoles={["admin"]}>
            <AdminDashboard />
          </ProtectedRoute>
        }
      />
      <Route
        path="/instructor-dashboard"
        element={
          <ProtectedRoute allowedRoles={["instructor"]}>
            <InstructorDashboard />
          </ProtectedRoute>
        }
      />
      <Route
        path="/student-dashboard"
        element={
          <ProtectedRoute allowedRoles={["student"]}>
            <StudentDashboard />
          </ProtectedRoute>
        }
      />

      {/* Default route */}
      <Route path="*" element={<Home />} />
    </Routes>
  );
}

export default App;
