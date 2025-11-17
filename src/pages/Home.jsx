import React, { useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

function Home() {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");
  const role = localStorage.getItem("role");

  // ✅ Auto redirect if user already logged in
  useEffect(() => {
    if (token && role) {
      if (role === "admin") navigate("/admin-dashboard");
      else if (role === "instructor") navigate("/instructor-dashboard");
      else navigate("/student-dashboard");
    }
  }, [token, role, navigate]);

  // ✅ Logout Function
  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    navigate("/");
  };

  // ✅ Redirect to dashboard manually
  const goToDashboard = () => {
    if (role === "admin") navigate("/admin-dashboard");
    else if (role === "instructor") navigate("/instructor-dashboard");
    else navigate("/student-dashboard");
  };

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500 text-white relative overflow-hidden">
      {/* Floating glow elements */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          className="absolute w-96 h-96 bg-pink-400/20 rounded-full blur-3xl top-20 left-10"
          animate={{ x: [0, 50, 0], y: [0, 40, 0] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute w-96 h-96 bg-blue-400/20 rounded-full blur-3xl bottom-10 right-10"
          animate={{ x: [0, -60, 0], y: [0, -30, 0] }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>

      {/* Navbar */}
      <nav className="z-10 flex items-center justify-between px-10 py-5 bg-white/10 backdrop-blur-lg shadow-lg sticky top-0">
        <motion.h1
          className="text-2xl font-bold text-yellow-300 cursor-pointer"
          whileHover={{ scale: 1.05 }}
          onClick={() => navigate("/")}
        >
          CodeQuest 🚀
        </motion.h1>

        <ul className="flex items-center gap-6 font-medium">
          <li>
            <Link to="/" className="hover:text-yellow-300 transition duration-200">
              Home
            </Link>
          </li>
          <li>
            <Link to="/Course" className="hover:text-yellow-300 transition duration-200">
              Course
            </Link>
          </li>
          {token && (
            <li>
              <button
                onClick={goToDashboard}
                className="hover:text-yellow-300 transition duration-200"
              >
                Dashboard
              </button>
            </li>
          )}
        </ul>

        <div className="flex gap-3">
          {!token ? (
            <>
              <Link
                to="/login"
                className="px-5 py-2 bg-blue-600 hover:bg-blue-700 rounded-xl shadow-lg font-semibold transition transform hover:scale-105"
              >
                Login
              </Link>
              <Link
                to="/signup"
                className="px-5 py-2 bg-green-600 hover:bg-green-700 rounded-xl shadow-lg font-semibold transition transform hover:scale-105"
              >
                Signup
              </Link>
            </>
          ) : (
            <button
              onClick={handleLogout}
              className="px-5 py-2 bg-red-600 hover:bg-red-700 rounded-xl shadow-lg font-semibold transition transform hover:scale-105"
            >
              Logout
            </button>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <div className="flex flex-col-reverse md:flex-row items-center justify-center flex-1 px-6 py-10 md:py-20 z-10">
        {/* Text Content */}
        <div className="flex-1 text-center md:text-left">
          <motion.h1
            className="text-5xl md:text-6xl font-extrabold mb-6 drop-shadow-lg"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
          >
            Learn <span className="text-yellow-300">Coding</span> the Fun Way 🎮
          </motion.h1>

          <p className="text-lg md:text-xl text-white/90 mb-8 max-w-xl">
            Join <span className="font-semibold text-yellow-200">CodeQuest</span> — a
            platform where learning programming feels like a game.  
            Earn rewards, complete challenges, and become a real coder! 👩‍💻
          </p>

          {!token && (
            <div className="flex flex-wrap gap-4 justify-center md:justify-start">
              <Link
                to="/signup"
                className="px-8 py-3 bg-green-600 hover:bg-green-700 rounded-2xl shadow-lg font-semibold transition transform hover:scale-105"
              >
                Get Started
              </Link>
              <Link
                to="/login"
                className="px-8 py-3 bg-blue-600 hover:bg-blue-700 rounded-2xl shadow-lg font-semibold transition transform hover:scale-105"
              >
                Login
              </Link>
            </div>
          )}
        </div>

        {/* Hero Image */}
        <motion.div
          className="flex-1 flex justify-center mb-8 md:mb-0"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2 }}
        >
          <img
            src="https://images.all-free-download.com/images/graphiclarge/software_development_and_coding_programming_of_concept_data_processing_computer_code_with_window_interface_flat_isometric_illustration_6844797.jpg"
            alt="Coding Illustration"
            className="w-full md:w-6/7 rounded-3xl shadow-2xl border border-white/20"
          />
        </motion.div>
      </div>

      {/* Footer */}
      <footer className="text-center text-white/70 py-5 text-sm">
        © {new Date().getFullYear()} CodeQuest | Learn. Play. Code.
      </footer>
    </div>
  );
}

export default Home;
