import React, { useEffect, useState, useRef } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";

export default function CoursePlayer() {
  const { courseId } = useParams();
  const token = localStorage.getItem("token");

  const [course, setCourse] = useState(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  const iframeRef = useRef(null);
  let watchInterval;

  // Fetch course details
  const fetchCourse = async () => {
    try {
      const res = await axios.get(
        `${import.meta.env.VITE_API_URL}/api/student/my-courses`,
        { headers: { Authorization: `Bearer ${token}` } }
      );

      const found = res.data.find((c) => c._id === courseId);
      setCourse(found);
    } catch (err) {
      console.error("Fetch course error:", err);
    }
  };

  // Update video progress every 8 seconds
  const updateProgress = async () => {
    try {
      await axios.post(
        `${import.meta.env.VITE_API_URL}/api/student/update-progress`,
        {
          courseId,
          videoIndex: currentIndex,
          watchedSeconds: Date.now(), // only marking watched, since YouTube doesn't give seconds
          totalSeconds: 100,
        },
        { headers: { Authorization: `Bearer ${token}` } }
      );
    } catch (err) {
      console.error("Progress update error:", err);
    }
  };

  useEffect(() => {
    fetchCourse();
  }, []);

  // Auto progress update every 8 seconds
  useEffect(() => {
    watchInterval = setInterval(() => updateProgress(), 8000);
    return () => clearInterval(watchInterval);
  }, [currentIndex]);

  if (!course)
    return <div className="text-center text-xl mt-10">Loading course…</div>;

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <h2 className="text-3xl font-bold mb-4">{course.title}</h2>
      <p className="text-gray-700 mb-6">{course.description}</p>

      <div className="flex gap-6">
        {/* LEFT — VIDEO PLAYER */}
        <div className="flex-1 bg-white shadow rounded-xl p-4">
          <h3 className="text-xl font-semibold mb-3">
            🎬 {course.videoLinks[currentIndex].title || `Video ${currentIndex + 1}`}
          </h3>

          <div className="w-full h-[420px]">
            <iframe
              ref={iframeRef}
              className="w-full h-full rounded-lg"
              src={course.videoLinks[currentIndex]}
              allowFullScreen
            ></iframe>
          </div>

          {/* Progress Indicator */}
          <div className="mt-4">
            <p className="text-sm text-gray-600">Progress Saved ✔</p>
          </div>
        </div>

        {/* RIGHT — VIDEO LIST */}
        <div className="w-80 bg-white shadow rounded-xl p-4 h-fit">
          <h3 className="text-lg font-semibold mb-3">📚 Course Content</h3>

          {course.videoLinks.map((link, i) => (
            <div
              key={i}
              className={`p-3 rounded-lg mb-2 cursor-pointer border 
                ${i === currentIndex ? "bg-purple-600 text-white" : "bg-gray-100"}
              `}
              onClick={() => setCurrentIndex(i)}
            >
              Video {i + 1}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
