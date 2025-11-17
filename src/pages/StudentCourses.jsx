import React, { useEffect, useState } from "react";
import axios from "axios";

export default function StudentCourses() {
  const [courses, setCourses] = useState([]);
  const [message, setMessage] = useState("");
  const token = localStorage.getItem("token");

  // ✅ Fetch all available courses
  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const res = await axios.get("http://localhost:4000/api/courses");
        setCourses(res.data);
      } catch (err) {
        console.error(err);
        setMessage("Failed to load courses");
      }
    };
    fetchCourses();
  }, []);

  // ✅ Enroll in course
  const enrollInCourse = async (id) => {
    try {
      await axios.post(
        `http://localhost:4000/api/student/enroll/${id}`,
        {},
        { headers: { Authorization: `Bearer ${token}` } }
      );
      alert("✅ Enrolled successfully!");
    } catch (err) {
      alert(err.response?.data?.message || "Enrollment failed");
    }
  };

  return (
    <div className="p-8 bg-gray-100 min-h-screen">
      <h2 className="text-3xl font-bold mb-6 text-gray-800">📚 Available Courses</h2>

      {message && <p className="text-red-500">{message}</p>}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {courses.map((course) => (
          <div
            key={course._id}
            className="bg-white shadow-md rounded-xl p-5 border border-gray-200"
          >
            <h3 className="text-lg font-semibold text-purple-600">{course.title}</h3>
            <p className="text-gray-700 text-sm mt-1 mb-3">{course.description}</p>
            <p className="text-gray-500 text-sm mb-2">
              👩‍🏫 Instructor: {course.instructor?.name || "Unknown"}
            </p>

            <div className="flex flex-wrap gap-2 mb-3">
              {course.videoLinks?.map((link, i) => (
                <a
                  key={i}
                  href={link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-500 text-sm underline"
                >
                  ▶ Video {i + 1}
                </a>
              ))}
            </div>

            <button
              onClick={() => enrollInCourse(course._id)}
              className="bg-green-500 hover:bg-green-600 text-white py-2 px-4 rounded-lg mt-3"
            >
              Enroll Now
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
