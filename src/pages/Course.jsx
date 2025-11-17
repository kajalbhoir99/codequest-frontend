import React, { useEffect, useState } from "react";
import axios from "axios";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

export default function Course() {
  const [courses, setCourses] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const navigate = useNavigate();

  // Load all courses on page load
  useEffect(() => {
    axios
      .get(`${import.meta.env.VITE_API_URL}/api/courses`)
      .then((res) => setCourses(res.data))
      .catch((err) => console.error("❌ Course fetch error:", err));
  }, []);

  // Filter + Search logic
  const filteredCourses = courses.filter(
    (course) =>
      (category === "all" || course.category === category) &&
      (course.title.toLowerCase().includes(search.toLowerCase()) ||
        course.instructor?.name?.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <div className="min-h-screen p-8 bg-gradient-to-br from-gray-900 via-purple-900 to-black text-white">
      <h2 className="text-4xl font-extrabold text-center mb-8 text-yellow-400">
        📚 All Courses
      </h2>

      {/* Search and Filter */}
      <div className="flex flex-col md:flex-row gap-4 justify-center mb-8">
        <input
          type="text"
          placeholder="Search course or instructor..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="px-4 py-2 rounded-lg w-full md:w-1/2 bg-white/10 border border-white/20 text-white focus:outline-none focus:ring-2 focus:ring-yellow-400"
        />

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-yellow-400"
        >
          <option value="all">All Categories</option>

          {[...new Set(courses.map((c) => c.category).filter(Boolean))].map(
            (cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            )
          )}
        </select>
      </div>

      {/* Course Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredCourses.map((course) => (
          <motion.div
            key={course._id}
            whileHover={{ scale: 1.03 }}
            className="bg-white/10 p-5 rounded-2xl shadow-xl border border-white/10"
          >
            <h3 className="text-2xl font-bold text-yellow-300">
              {course.title}
            </h3>

            <p className="mt-2 text-sm text-gray-300 line-clamp-3">
              {course.description}
            </p>

            <p className="mt-3 text-sm text-gray-400">
              👩‍🏫 Instructor:{" "}
              <span className="text-white">
                {course.instructor?.name || "Unknown"}
              </span>
            </p>

            {course.category && (
              <p className="text-xs mt-1 text-gray-500">
                🏷 Category: {course.category}
              </p>
            )}

            <p className="mt-3 text-lg font-semibold text-green-300">
              {course.price > 0 ? `₹${course.price}` : "Free"}
            </p>

            <button
              onClick={() =>
                navigate(`/course-details/${course._id}`, {
                  state: { course },
                })
              }
              className="w-full mt-4 bg-yellow-400 hover:bg-yellow-500 text-black font-semibold py-2 rounded-lg transition"
            >
              View Course
            </button>
          </motion.div>
        ))}

        {/* No courses found */}
        {filteredCourses.length === 0 && (
          <p className="text-center col-span-full text-gray-300 text-lg">
            No courses found.
          </p>
        )}
      </div>
    </div>
  );
}
