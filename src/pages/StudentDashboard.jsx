import React, { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import axios from "axios";
import StudentSidebar from "../components/StudentSidebar";

export default function StudentDashboard() {
  const [searchParams] = useSearchParams();
  const defaultTab = searchParams.get("tab") || "courses"; // ✅ Default tab from URL
  const [activeTab, setActiveTab] = useState(defaultTab);
  const [courses, setCourses] = useState([]);
  const [enrolledCourses, setEnrolledCourses] = useState([]);
  const [message, setMessage] = useState("");
  const [videoDurations, setVideoDurations] = useState({});
  const [progress, setProgress] = useState({});
  const token = localStorage.getItem("token");

  // ✅ Fetch all available courses
  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const res = await axios.get("http://localhost:4000/api/courses");
        setCourses(res.data);
      } catch (err) {
        console.error(err);
        setMessage("Failed to load available courses");
      }
    };
    fetchCourses();
  }, []);

  // ✅ Fetch enrolled courses (on load + when switching tab)
  useEffect(() => {
    if (activeTab === "enrollments" || defaultTab === "enrollments") {
      const fetchEnrollments = async () => {
        try {
          const res = await axios.get(
            "http://localhost:4000/api/student/my-courses",
            { headers: { Authorization: `Bearer ${token}` } }
          );
          setEnrolledCourses(res.data);
        } catch (err) {
          console.error(err);
          setMessage("Failed to load enrolled courses");
        }
      };
      fetchEnrollments();
    }
  }, [activeTab, token, defaultTab]);

  const isEnrolled = (courseId) =>
    enrolledCourses.some((c) => c._id === courseId);

  const enrollInCourse = async (id) => {
    try {
      await axios.post(
        `http://localhost:4000/api/student/enroll/${id}`,
        {},
        { headers: { Authorization: `Bearer ${token}` } }
      );
      alert("✅ Enrolled successfully!");
      setActiveTab("enrollments");
    } catch (err) {
      alert(err.response?.data?.message || "Enrollment failed");
    }
  };
  // ✅ Track when video metadata is loaded
const handleMetadataLoaded = (courseId, index, e) => {
  const total = e.target.duration;
  setProgress((prev) => ({
    ...prev,
    [`${courseId}-${index}`]: { ...prev[`${courseId}-${index}`], total },
  }));
};

// ✅ Track video progress
const handleVideoProgress = async (courseId, index, e) => {
  const watched = e.target.currentTime;
  const total = e.target.duration;
  const percent = Math.floor((watched / total) * 100);

  setProgress((prev) => ({
    ...prev,
    [`${courseId}-${index}`]: { watched, total, percent },
  }));

  try {
    await axios.post(
      "http://localhost:4000/api/student/update-progress",
      {
        courseId,
        videoIndex: index,
        watchedSeconds: Math.floor(watched),
        totalSeconds: Math.floor(total),
      },
      { headers: { Authorization: `Bearer ${token}` } }
    );
  } catch (err) {
    console.error("Error saving progress:", err);
  }
};


  return (
    <div className="flex min-h-screen bg-gray-100">
      <StudentSidebar setActiveTab={setActiveTab} />

      <div className="flex-1 p-8">
        <h2 className="text-3xl font-bold mb-8 text-gray-800 text-center">
          🎓 Student Dashboard
        </h2>

        {/* Tabs */}
        <div className="flex justify-center gap-6 mb-8">
          <button
            onClick={() => setActiveTab("courses")}
            className={`px-6 py-2 rounded-lg font-semibold ${
              activeTab === "courses"
                ? "bg-blue-600 text-white"
                : "bg-gray-300 text-gray-800 hover:bg-gray-400"
            }`}
          >
            All Courses
          </button>
          <button
            onClick={() => setActiveTab("enrollments")}
            className={`px-6 py-2 rounded-lg font-semibold ${
              activeTab === "enrollments"
                ? "bg-green-600 text-white"
                : "bg-gray-300 text-gray-800 hover:bg-gray-400"
            }`}
          >
            My Enrollments
          </button>
        </div>

        {message && <p className="text-center text-red-500 mb-4">{message}</p>}

        {/* ===================== All Courses ===================== */}
        {activeTab === "courses" && (
          <div>
            {courses.length === 0 ? (
              <p className="text-center text-gray-600">
                No courses available yet.
              </p>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {courses.map((course) => {
                  const enrolled = isEnrolled(course._id);
                  return (
                    <div
                      key={course._id}
                      className="bg-white shadow-md rounded-2xl p-6 border border-gray-200"
                    >
                      <h3 className="text-xl font-semibold text-purple-700 mb-1">
                        {course.title}
                      </h3>
                      <p className="text-gray-700 text-sm mb-3">
                        {course.description}
                      </p>
                      <p className="text-sm text-gray-500 mb-3">
                        👩‍🏫 Instructor: {course.instructor?.name || "Unknown"}
                      </p>
                      {!enrolled &&
                        (course.price > 0 ? (
                          <button
                            onClick={async () => {
                              try {
                                const res = await axios.post(
                                  "http://localhost:4000/api/payment/create-checkout-session",
                                  {
                                    courseId: course._id,
                                    courseTitle: course.title,
                                    price: course.price,
                                  },
                                  { headers: { Authorization: `Bearer ${token}` } }
                                );
                                window.location.href = res.data.url;
                              } catch (err) {
                                alert("Payment failed. Please try again.");
                                console.error(err);
                              }
                            }}
                            className="w-full bg-purple-600 hover:bg-purple-700 text-white py-2 mt-3 rounded-lg transition"
                          >
                            💳 Buy Now (₹{course.price})
                          </button>
                        ) : (
                          <button
                            onClick={() => enrollInCourse(course._id)}
                            className="w-full bg-green-500 hover:bg-green-600 text-white py-2 mt-3 rounded-lg transition"
                          >
                            Enroll Now
                          </button>
                        ))}
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* ===================== My Enrollments ===================== */}
        {activeTab === "enrollments" && (
          <div>
            {enrolledCourses.length === 0 ? (
              <p className="text-center text-gray-600">
                You haven’t enrolled in any courses yet.
              </p>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {enrolledCourses.map((course) => (
                  <div
                    key={course._id}
                    className="bg-white shadow-md rounded-2xl p-6 border border-gray-200"
                  >
                    <h3 className="text-xl font-semibold text-purple-700 mb-1">
                      {course.title}
                    </h3>
                    <p className="text-gray-700 text-sm mb-3">
                      {course.description}
                    </p>

                    {/* Videos */}
                    <div className="space-y-6 mt-3">
                      {course.videoLinks?.map((link, i) => {
  if (!link) return null;

  let embedLink = "";
  try {
    const url = new URL(link);
    if (url.hostname.includes("youtube.com")) {
      const videoId = url.searchParams.get("v");
      if (videoId) embedLink = `https://www.youtube.com/embed/${videoId}`;
    } else if (url.hostname.includes("youtu.be")) {
      const videoId = url.pathname.slice(1);
      embedLink = `https://www.youtube.com/embed/${videoId}`;
    }
  } catch (e) {
    console.error("Invalid URL:", link);
  }

  if (!embedLink) {
    return (
      <p key={`${course._id}-invalid-${i}`} className="text-red-500 text-sm">
        ⚠️ Unsupported video link: {link}
      </p>
    );
  }

  const progressData = progress[`${course._id}-${i}`];
  const percent = progressData?.percent || 0;

  return (
    <div key={`${course._id}-${i}`} className="mb-8">
      <iframe
        src={embedLink}
        title={`Video ${i + 1}`}
        className="w-full h-56 rounded-lg shadow-md"
        frameBorder="0"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
        onLoadedMetadata={(e) => handleMetadataLoaded(course._id, i, e)}
        onTimeUpdate={(e) => handleVideoProgress(course._id, i, e)}
      ></iframe>

      {/* ✅ Animated Progress Bar */}
      <div className="mt-3 bg-gray-200 rounded-full h-3 w-full overflow-hidden">
        <div
          className="bg-blue-500 h-3 rounded-full transition-all duration-500 ease-out"
          style={{ width: `${percent}%` }}
        ></div>
      </div>

      <p className="text-sm text-gray-600 mt-1 text-right">
        {percent.toFixed(0)}% watched
      </p>
    </div>
  );
})}

                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
        
      </div>
    </div>
  );
}
