import React from "react";
import { useNavigate, useLocation } from "react-router-dom";
import {
  LayoutDashboard,
  BookOpen,
  GraduationCap,
  LogOut,
} from "lucide-react";

export default function StudentSidebar({ setActiveTab }) {
  const navigate = useNavigate();
  const location = useLocation();

  const menuItems = [
    {
      label: "Dashboard",
      icon: <LayoutDashboard size={18} />,
      path: "/student-dashboard",
    },
    {
      label: "All Courses",
      icon: <BookOpen size={18} />,
      path: "/student-dashboard?tab=courses",
    },
    {
      label: "My Enrollments",
      icon: <GraduationCap size={18} />,
      path: "/student-dashboard?tab=enrollments",
    },
  ];

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    navigate("/login");
  };

  return (
    <div className="w-64 bg-gradient-to-b from-indigo-600 to-purple-700 text-white min-h-screen shadow-xl flex flex-col">
      <div className="p-6 border-b border-purple-500">
        <h2 className="text-2xl font-bold tracking-wide">🎓 SmartLMS</h2>
        <p className="text-sm text-purple-200 mt-1">Student Portal</p>
      </div>

      {/* Navigation Menu */}
      <nav className="flex-1 p-4 space-y-2">
  {menuItems.map((item) => {
    const isActive =
      (item.label === "All Courses" && window.location.href.includes("courses")) ||
      (item.label === "My Enrollments" && window.location.href.includes("enrollments"));

    return (
      <button
        key={item.label}
        onClick={() => {
          if (item.label === "All Courses") setActiveTab("courses");
          else if (item.label === "My Enrollments") setActiveTab("enrollments");
          else navigate("/student-dashboard");
        }}
        className={`w-full flex items-center gap-3 px-4 py-2 rounded-lg text-left transition ${
          isActive
            ? "bg-purple-500 text-white shadow-md"
            : "hover:bg-purple-500/60 text-purple-100"
        }`}
      >
        {item.icon}
        <span className="font-medium">{item.label}</span>
      </button>
    );
  })}
</nav>


      {/* Logout Button */}
      <div className="p-4 border-t border-purple-500">
        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-4 py-2 rounded-lg bg-red-500 hover:bg-red-600 text-white font-medium transition"
        >
          <LogOut size={18} /> Logout
        </button>
      </div>
    </div>
  );
}
