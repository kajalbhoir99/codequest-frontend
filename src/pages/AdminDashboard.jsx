import React, { useState, useEffect } from "react";
import axios from "axios";
import { motion, AnimatePresence } from "framer-motion";
import {
  Users,
  BookOpen,
  GraduationCap,
  Shield,
  Trash2,
  ArrowUpCircle,
  BarChart3,
  LogOut,
  Info,
  X,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function AdminDashboard() {
  const navigate = useNavigate();
  const [active, setActive] = useState("dashboard");
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalStudents: 0,
    totalInstructors: 0,
    totalCourses: 0,
  });
  const [users, setUsers] = useState([]);
  const [courses, setCourses] = useState([]);

  // Modal State
  const [selectedCourse, setSelectedCourse] = useState(null);

  // Filters & Pagination
  const [searchTerm, setSearchTerm] = useState("");
  const [filterRole, setFilterRole] = useState("all");
  const [courseSearch, setCourseSearch] = useState("");
  const [courseCategory, setCourseCategory] = useState("all");
  const [currentCoursePage, setCurrentCoursePage] = useState(1);
  const coursesPerPage = 6;

  // Auth
  const token = localStorage.getItem("token");
  const name = localStorage.getItem("name") || "Admin";
  const API = import.meta.env.VITE_API_URL + "/admin";

  // Logout
  const handleLogout = () => {
    localStorage.clear();
    navigate("/");
  };

  // Fetch Dashboard Stats
  const fetchStats = async () => {
    try {
      const res = await axios.get(`${API}/stats`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setStats(res.data);
    } catch (err) {
      console.error("Failed to fetch stats:", err);
    }
  };

  // Fetch Users
  const fetchUsers = async () => {
    try {
      const res = await axios.get(`${API}/users`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setUsers(res.data);
    } catch (err) {
      console.error("Failed to fetch users:", err);
    }
  };

  // Fetch Courses
  const fetchCourses = async () => {
    try {
      const res = await axios.get(`${API}/courses`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setCourses(res.data);
    } catch (err) {
      console.error("Failed to fetch courses:", err);
    }
  };

  // Load data per tab
  useEffect(() => {
    if (active === "dashboard") fetchStats();
    if (active === "users") fetchUsers();
    if (active === "courses") fetchCourses();
  }, [active]);

  // Delete User
  const deleteUser = async (id) => {
    if (!window.confirm("Delete this user?")) return;
    try {
      await axios.delete(`${API}/users/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      alert("✅ User deleted!");
      fetchUsers();
    } catch {
      alert("❌ Failed to delete user");
    }
  };

  // Promote User
  const promoteUser = async (id) => {
    try {
      await axios.put(`${API}/make-instructor/${id}`, {}, {
        headers: { Authorization: `Bearer ${token}` },
      });
      alert("✅ User promoted to Instructor!");
      fetchUsers();
    } catch {
      alert("❌ Failed to promote user");
    }
  };

  // Delete Course
  const deleteCourse = async (id) => {
    if (!window.confirm("Delete this course?")) return;
    try {
      await axios.delete(`${API}/courses/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      alert("✅ Course deleted!");
      fetchCourses();
    } catch {
      alert("❌ Failed to delete course");
    }
  };

  // Filtered + Paginated Courses
  const filteredCourses = () =>
    courses.filter(
      (course) =>
        (courseCategory === "all" || course.category === courseCategory) &&
        (course.title.toLowerCase().includes(courseSearch) ||
          course.instructor?.name?.toLowerCase().includes(courseSearch))
    );

  const indexOfLastCourse = currentCoursePage * coursesPerPage;
  const indexOfFirstCourse = indexOfLastCourse - coursesPerPage;

  // Sidebar
  const menu = [
    { id: "dashboard", icon: <BarChart3 />, label: "Dashboard" },
    { id: "users", icon: <Users />, label: "Manage Users" },
    { id: "courses", icon: <BookOpen />, label: "Manage Courses" },
  ];

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-indigo-800 text-white relative overflow-hidden">
      {/* Floating light animation */}
      <motion.div
        className="absolute w-96 h-96 bg-blue-400/20 rounded-full blur-3xl top-20 left-20"
        animate={{ x: [0, 60, 0], y: [0, 40, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Sidebar */}
      <div className="w-64 bg-white/10 backdrop-blur-lg p-5 flex flex-col shadow-xl z-10">
        <h1 className="text-2xl font-bold mb-6 text-yellow-300">Admin 👑</h1>
        <div className="flex flex-col gap-4">
          {menu.map((item) => (
            <button
              key={item.id}
              onClick={() => setActive(item.id)}
              className={`flex items-center gap-3 px-4 py-2 rounded-xl transition ${
                active === item.id
                  ? "bg-yellow-300 text-black font-semibold"
                  : "hover:bg-white/10"
              }`}
            >
              {item.icon}
              {item.label}
            </button>
          ))}
        </div>
        <div className="mt-auto pt-5">
          <button
            onClick={handleLogout}
            className="flex items-center gap-3 px-4 py-2 bg-red-600 hover:bg-red-700 rounded-xl w-full justify-center font-semibold"
          >
            <LogOut /> Logout
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 p-10 overflow-y-auto">
        <motion.h2
          className="text-4xl font-bold mb-8 text-center"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
        >
          Welcome, <span className="text-yellow-300">{name}</span> 👋
        </motion.h2>

        {/* Dashboard */}
        {active === "dashboard" && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <StatCard icon={<Users />} title="Total Users" value={stats.totalUsers} color="blue" />
            <StatCard icon={<GraduationCap />} title="Students" value={stats.totalStudents} color="green" />
            <StatCard icon={<Shield />} title="Instructors" value={stats.totalInstructors} color="yellow" />
            <StatCard icon={<BookOpen />} title="Courses" value={stats.totalCourses} color="purple" />
          </div>
        )}

        {/* Manage Users */}
        {active === "users" && (
          <div>
            <h3 className="text-2xl font-semibold mb-4">👥 Manage Users</h3>
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-4">
              <input
                type="text"
                placeholder="Search by name or email..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value.toLowerCase())}
                className="bg-white/10 border border-white/20 rounded-lg px-4 py-2 w-full md:w-1/2 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-yellow-400"
              />
              <select
                value={filterRole}
                onChange={(e) => setFilterRole(e.target.value)}
                className="bg-white/10 border border-white/20 rounded-lg px-3 py-2 text-white focus:outline-none focus:ring-2 focus:ring-yellow-400"
              >
                <option value="all">All Roles</option>
                <option value="student">Students</option>
                <option value="instructor">Instructors</option>
                <option value="admin">Admins</option>
              </select>
            </div>

            <div className="overflow-x-auto bg-white/10 p-4 rounded-xl">
              <table className="w-full text-left">
                <thead>
                  <tr className="text-yellow-300 border-b border-white/20">
                    <th>Name</th>
                    <th>Email</th>
                    <th>Role</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {users
                    .filter(
                      (user) =>
                        (filterRole === "all" || user.role === filterRole) &&
                        (user.name.toLowerCase().includes(searchTerm) ||
                          user.email.toLowerCase().includes(searchTerm))
                    )
                    .map((user) => (
                      <tr key={user._id} className="border-b border-white/10 hover:bg-white/5">
                        <td>{user.name}</td>
                        <td>{user.email}</td>
                        <td className="capitalize">{user.role}</td>
                        <td className="flex gap-3 py-2">
                          {user.role === "student" && (
                            <button
                              onClick={() => promoteUser(user._id)}
                              className="flex items-center gap-1 bg-green-500 hover:bg-green-600 px-3 py-1 rounded-lg"
                            >
                              <ArrowUpCircle size={16} /> Promote
                            </button>
                          )}
                          <button
                            onClick={() => deleteUser(user._id)}
                            className="flex items-center gap-1 bg-red-600 hover:bg-red-700 px-3 py-1 rounded-lg"
                          >
                            <Trash2 size={16} /> Delete
                          </button>
                        </td>
                      </tr>
                    ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Manage Courses */}
        {active === "courses" && (
          <div>
            <h3 className="text-2xl font-semibold mb-4">📚 Manage Courses</h3>
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-4">
              <input
                type="text"
                placeholder="Search by course title or instructor..."
                value={courseSearch}
                onChange={(e) => {
                  setCourseSearch(e.target.value.toLowerCase());
                  setCurrentCoursePage(1);
                }}
                className="bg-white/10 border border-white/20 rounded-lg px-4 py-2 w-full md:w-1/2 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-yellow-400"
              />
              <select
                value={courseCategory}
                onChange={(e) => {
                  setCourseCategory(e.target.value);
                  setCurrentCoursePage(1);
                }}
                className="bg-white/10 border border-white/20 rounded-lg px-3 py-2 text-white focus:outline-none focus:ring-2 focus:ring-yellow-400"
              >
                <option value="all">All Categories</option>
                {[...new Set(courses.map((c) => c.category).filter(Boolean))].map((cat) => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>

            {/* Courses Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredCourses()
                .slice(indexOfFirstCourse, indexOfLastCourse)
                .map((course) => (
                  <motion.div
                    key={course._id}
                    whileHover={{ scale: 1.02 }}
                    transition={{ duration: 0.2 }}
                    className="bg-white/10 p-5 rounded-xl shadow-lg border border-white/10"
                  >
                    <h4 className="text-xl font-semibold text-yellow-300">{course.title}</h4>
                    <p className="text-white/80 line-clamp-2 mt-2">{course.description}</p>
                    <p className="text-sm mt-2">👩‍🏫 {course.instructor?.name || "Unknown"}</p>
                    <div className="flex gap-2 mt-3">
                      <button
                        onClick={() => setSelectedCourse(course)}
                        className="flex items-center gap-1 bg-blue-500 hover:bg-blue-600 px-3 py-1 rounded-lg"
                      >
                        <Info size={16} /> View
                      </button>
                      <button
                        onClick={() => deleteCourse(course._id)}
                        className="flex items-center gap-1 bg-red-600 hover:bg-red-700 px-3 py-1 rounded-lg"
                      >
                        <Trash2 size={16} /> Delete
                      </button>
                    </div>
                  </motion.div>
                ))}
            </div>

            {/* Pagination */}
            {filteredCourses().length > coursesPerPage && (
              <div className="flex justify-center gap-4 mt-6">
                <button
                  onClick={() => setCurrentCoursePage((prev) => Math.max(prev - 1, 1))}
                  disabled={currentCoursePage === 1}
                  className={`px-4 py-2 rounded-lg font-semibold ${
                    currentCoursePage === 1
                      ? "bg-gray-600 cursor-not-allowed"
                      : "bg-yellow-400 hover:bg-yellow-500 text-black"
                  }`}
                >
                  Previous
                </button>
                <span>
                  Page <span className="text-yellow-400">{currentCoursePage}</span> of{" "}
                  {Math.ceil(filteredCourses().length / coursesPerPage)}
                </span>
                <button
                  onClick={() =>
                    setCurrentCoursePage((prev) =>
                      Math.min(prev + 1, Math.ceil(filteredCourses().length / coursesPerPage))
                    )
                  }
                  disabled={currentCoursePage === Math.ceil(filteredCourses().length / coursesPerPage)}
                  className={`px-4 py-2 rounded-lg font-semibold ${
                    currentCoursePage === Math.ceil(filteredCourses().length / coursesPerPage)
                      ? "bg-gray-600 cursor-not-allowed"
                      : "bg-yellow-400 hover:bg-yellow-500 text-black"
                  }`}
                >
                  Next
                </button>
              </div>
            )}
          </div>
        )}

        {/* 🔍 Course Details Modal */}
        <AnimatePresence>
          {selectedCourse && (
            <motion.div
              className="fixed inset-0 bg-black/70 flex items-center justify-center z-50"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <motion.div
                className="bg-white/10 backdrop-blur-md rounded-2xl p-8 w-[90%] max-w-2xl shadow-2xl border border-white/20 text-white relative"
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
              >
                <button
                  className="absolute top-4 right-4 text-gray-300 hover:text-white"
                  onClick={() => setSelectedCourse(null)}
                >
                  <X size={24} />
                </button>
                <h2 className="text-3xl font-bold text-yellow-300 mb-4">
                  {selectedCourse.title}
                </h2>
                <p className="text-white/90 mb-4">{selectedCourse.description}</p>
                <p className="mb-2">👩‍🏫 Instructor: {selectedCourse.instructor?.name || "Unknown"}</p>
                <p className="mb-2 text-sm text-gray-300">
                  📧 Email: {selectedCourse.instructor?.email || "N/A"}
                </p>
                <p className="mb-2 text-sm text-gray-300">
                  🎓 Enrolled Students: {selectedCourse.enrolledStudents?.length || 0}
                </p>
                <p className="mb-2 text-sm text-gray-300">
                  🏷 Category: {selectedCourse.category || "Uncategorized"}
                </p>
                <button
                  onClick={() => setSelectedCourse(null)}
                  className="mt-6 bg-yellow-400 hover:bg-yellow-500 text-black px-6 py-2 rounded-xl font-semibold"
                >
                  Close
                </button>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

// Small StatCard Component
const StatCard = ({ icon, title, value, color }) => {
  const colorMap = {
    blue: "from-blue-500 to-cyan-500",
    green: "from-green-500 to-emerald-500",
    yellow: "from-yellow-400 to-amber-500",
    purple: "from-purple-500 to-pink-500",
  };
  return (
    <motion.div
      whileHover={{ y: -5 }}
      className={`bg-gradient-to-br ${colorMap[color]} text-white p-6 rounded-2xl shadow-xl`}
    >
      <div className="flex items-center justify-between">
        <div>{icon}</div>
        <h3 className="text-lg font-semibold">{title}</h3>
      </div>
      <p className="text-3xl font-bold mt-4">{value ?? 0}</p>
    </motion.div>
  );
};
