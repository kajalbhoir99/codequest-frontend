import React from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { BookOpen, PlusCircle, LogOut } from "lucide-react";

export default function InstructorSidebar() {
  const navigate = useNavigate();
  const location = useLocation();

  const menu = [
    { name: "My Courses", path: "/instructor-dashboard", icon: <BookOpen size={20} /> },
    { name: "Create Course", path: "/instructor-create", icon: <PlusCircle size={20} /> },
  ];

  const handleLogout = () => {
    localStorage.clear();
    navigate("/login");
  };

  return (
    <div className="h-screen w-64 bg-gradient-to-b from-green-700 to-teal-800 text-white flex flex-col shadow-xl">
      <h2 className="text-2xl font-bold text-center py-6 border-b border-white/20">
        Instructor Panel
      </h2>

      <nav className="flex-1 p-4 space-y-2">
        {menu.map((item) => (
          <button
            key={item.name}
            onClick={() => navigate(item.path)}
            className={`flex items-center gap-3 w-full p-3 rounded-lg transition-all ${
              location.pathname === item.path
                ? "bg-white/20 font-semibold"
                : "hover:bg-white/10"
            }`}
          >
            {item.icon}
            {item.name}
          </button>
        ))}
      </nav>

      <button
        onClick={handleLogout}
        className="m-4 bg-red-500 hover:bg-red-600 text-white py-2 rounded-lg transition flex items-center justify-center gap-2"
      >
        <LogOut size={18} />
        Logout
      </button>
    </div>
  );
}
