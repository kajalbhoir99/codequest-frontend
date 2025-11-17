import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

export default function StudentEnrollments() {
  const [courses, setCourses] = useState([]);
  const token = localStorage.getItem("token");

  // Fetch student courses
  const fetchEnrollments = async () => {
    try {
      const res = await axios.get(
        `${import.meta.env.VITE_API_URL}/api/student/my-courses`,
        { headers: { Authorization: `Bearer ${token}` } }
      );

      setCourses(res.data);
    } catch (err) {
      console.error("Error fetching courses:", err);
    }
  };

  useEffect(() => {
    fetchEnrollments();
  }, []);

  // Calculate % progress
  const calculateProgress = (course) => {
    if (!course.progress || course.progress.length === 0) return 0;

    const totalVideos = course.videoLinks.length;
    const completedVideos = course.progress.filter(
      (p) => p.watchedSeconds >= p.totalSeconds
    ).length;

    return Math.round((completedVideos / totalVideos) * 100);
  };

  return (
    <div className="p-8 bg-gray-100 min-h-screen">
      <h2 className="text-3xl font-bold mb-6 text-gray-800">
        🎓 My Enrolled Courses
      </h2>

      {courses.length === 0 ? (
        <p className="text-gray-600">You haven’t enrolled in any courses yet.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {courses.map((course) => {
            const progress = calculateProgress(course);

            return (
              <div
                key={course._id}
                className="bg-white shadow rounded-xl overflow-hidden"
              >
                {/* Thumbnail */}
                <img
                  src={
                    course.thumbnail ||
                    "https://cdn-icons-png.flaticon.com/512/833/833453.png"
                  }
                  className="w-full h-40 object-cover bg-gray-200"
                />

                {/* Course Content */}
                <div className="p-5">
                  <h3 className="text-xl font-bold text-purple-600">
                    {course.title}
                  </h3>

                  <p className="text-gray-700 mt-1 mb-3 text-sm">
                    {course.description}
                  </p>

                  <p className="text-gray-500 text-sm">
                    👩‍🏫 {course.instructor?.name || "Unknown Instructor"}
                  </p>

                  {/* Paid / Free Badge */}
                  <p className="mt-2 text-xs font-semibold text-green-600">
                    {course.isPaid ? "🛒 Purchased" : "📚 Free Enrolled"}
                  </p>

                  {/* Progress Bar */}
                  <div className="mt-3">
                    <p className="text-gray-600 text-sm">Progress: {progress}%</p>
                    <div className="w-full bg-gray-200 h-2 rounded-full mt-1">
                      <div
                        className="bg-purple-600 h-2 rounded-full"
                        style={{ width: `${progress}%` }}
                      ></div>
                    </div>
                  </div>

                  {/* Watch Course Button */}
                  <Link
                    to={`/course-player/${course._id}`}
                    className="block bg-purple-600 text-white mt-4 py-2 rounded-lg text-center hover:bg-purple-700"
                  >
                    ▶ Continue Learning
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
