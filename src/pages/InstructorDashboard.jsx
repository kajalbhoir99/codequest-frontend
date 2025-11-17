import { useNavigate } from "react-router-dom";  // ✅ add this

import React, { useEffect, useState } from "react";
import axios from "axios";
import { Trash2, Edit, Users } from "lucide-react";

export default function InstructorDashboard() {
  const navigate = useNavigate();  // ✅ inside the component
  const [courses, setCourses] = useState([]);
  const [message, setMessage] = useState("");
  const token = localStorage.getItem("token");

  // ✅ Fetch instructor's own courses
  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const res = await axios.get("http://localhost:4000/api/instructor/my-courses", {
          headers: { Authorization: `Bearer ${token}` },
        });
        setCourses(res.data);
      } catch (err) {
        console.error(err);
        setMessage("Failed to load courses");
      }
    };
    fetchCourses();
  }, [token]);

  // ✅ View enrolled students
  const viewStudents = async (courseId) => {
    try {
      const res = await axios.get(
        `http://localhost:4000/api/instructor/enrollments/${courseId}`,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      alert(
        `Enrolled Students:\n${res.data.students
          .map((s) => `${s.name} (${s.email})`)
          .join("\n") || "No students enrolled yet"}`
      );
    } catch (err) {
      console.error(err);
      alert("Failed to load students");
    }
  };

  // ✅ Delete course
  const deleteCourse = async (id) => {
    if (!window.confirm("Are you sure you want to delete this course?")) return;

    try {
      await axios.delete(`http://localhost:4000/api/instructor/delete-course/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setCourses(courses.filter((c) => c._id !== id));
      setMessage("Course deleted successfully!");
    } catch (err) {
      console.error(err);
      setMessage("Error deleting course");
    }
  };

  // ✅ Edit course title/description (simple popup)
  const editCourse = async (course) => {
    const newTitle = prompt("Enter new title:", course.title);
    const newDescription = prompt("Enter new description:", course.description);
    if (!newTitle || !newDescription) return;

    try {
      const res = await axios.put(
        `http://localhost:4000/api/instructor/update-course/${course._id}`,
        { title: newTitle, description: newDescription },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setCourses(
        courses.map((c) => (c._id === course._id ? res.data.course : c))
      );
      setMessage("Course updated successfully!");
    } catch (err) {
      console.error(err);
      setMessage("Error updating course");
    }
  };

  return (
    <div className="flex-1 p-8 bg-gray-100 min-h-screen">
      <h2 className="text-3xl font-bold mb-6 text-gray-800">🎓 My Courses</h2>

      {message && (
        <div className="bg-yellow-100 border-l-4 border-yellow-500 text-yellow-800 p-3 mb-4 rounded">
          {message}
        </div>
      )}

      {courses.length === 0 ? (
        <p className="text-gray-600 text-center mt-10">No courses created yet.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {courses.map((course) => (
            <div
              key={course._id}
              className="bg-white p-5 rounded-2xl shadow-md hover:shadow-xl transition"
            >
              <h3 className="text-xl font-bold text-green-700 mb-2">{course.title}</h3>
              <p className="text-gray-600 text-sm mb-4">{course.description}</p>

              <div className="flex flex-wrap gap-2 mb-3">
                {course.videoLinks?.map((link, i) => (
                  <a
                    key={i}
                    href={link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-blue-500 underline"
                  >
                    Video {i + 1}
                  </a>
                ))}
              </div>

              <div className="flex justify-between mt-4">
                <button
                  onClick={() => viewStudents(course._id)}
                  className="flex items-center gap-2 bg-blue-500 hover:bg-blue-600 text-white px-3 py-1.5 rounded-lg text-sm"
                >
                  <Users size={16} /> View Students
                </button>

               <button
      onClick={() => navigate(`/edit-course/${course._id}`)}
      className="flex items-center gap-2 bg-yellow-400 hover:bg-yellow-500 text-black px-3 py-1.5 rounded-lg text-sm"
    >
      <Edit size={16} /> Edit
    </button>
                <button
    onClick={async () => {
      if (window.confirm("Are you sure you want to delete this course?")) {
        try {
          await axios.delete(
            `http://localhost:4000/api/instructor/delete-course/${course._id}`,
            { headers: { Authorization: `Bearer ${token}` } }
          );
          alert("✅ Course deleted successfully!");
          setCourses(courses.filter((c) => c._id !== course._id));
        } catch (err) {
          alert("❌ Failed to delete course");
          console.error(err);
        }
      }
    }}
    className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg flex items-center gap-2"
  >
    🗑️ Delete
  </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
