import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";

export default function EditCourse() {
  const { id } = useParams(); // Course ID from URL
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    price: 0,
    videoLinks: [""],
  });
  const [message, setMessage] = useState("");

  // ✅ Fetch existing course details
  useEffect(() => {
    const fetchCourse = async () => {
      try {
        const res = await axios.get(`http://localhost:4000/api/instructor/my-courses`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        const course = res.data.find((c) => c._id === id);
        if (course) {
          // Ensure all fields exist (some old courses may not have price)
          setFormData({
            title: course.title || "",
            description: course.description || "",
            price: course.price || 0,
            videoLinks: course.videoLinks && course.videoLinks.length > 0 ? course.videoLinks : [""],
          });
        }
      } catch (err) {
        console.error(err);
        setMessage("❌ Failed to load course details");
      }
    };
    fetchCourse();
  }, [id, token]);

  // ✅ Handle text input (title, description, price)
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // ✅ Handle video link input
  const handleVideoChange = (index, value) => {
    const newLinks = [...formData.videoLinks];
    newLinks[index] = value;
    setFormData({ ...formData, videoLinks: newLinks });
  };

  // ✅ Add a new video link field
  const addVideoField = () => {
    setFormData({ ...formData, videoLinks: [...formData.videoLinks, ""] });
  };

  // ✅ Remove a video link field
  const removeVideoField = (index) => {
    const newLinks = formData.videoLinks.filter((_, i) => i !== index);
    setFormData({ ...formData, videoLinks: newLinks });
  };

  // ✅ Submit update
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.put(
        `http://localhost:4000/api/instructor/update-course/${id}`,
        formData,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      setMessage("✅ Course updated successfully!");
      setTimeout(() => navigate("/instructor-dashboard"), 1500);
    } catch (err) {
      console.error(err);
      setMessage("❌ Failed to update course");
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100">
      <div className="bg-white shadow-2xl p-8 rounded-2xl w-full max-w-3xl">
        <h2 className="text-3xl font-bold mb-6 text-gray-800 text-center">
          ✏️ Edit Course
        </h2>

        {message && (
          <p
            className={`text-center mb-4 font-medium ${
              message.startsWith("✅") ? "text-green-600" : "text-red-500"
            }`}
          >
            {message}
          </p>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Title */}
          <input
            type="text"
            name="title"
            value={formData.title}
            onChange={handleChange}
            placeholder="Course Title"
            className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-400"
            required
          />

          {/* Description */}
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            placeholder="Course Description"
            className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-400"
            rows="4"
            required
          />

          {/* ✅ Price */}
          <div>
            <label className="block font-medium mb-2 text-gray-700">
              💰 Price (₹)
            </label>
            <input
              type="number"
              name="price"
              value={formData.price}
              onChange={handleChange}
              placeholder="Enter course price (0 for free)"
              className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-green-400"
              min="0"
              step="1"
            />
          </div>

          {/* Video Links */}
          <div>
            <label className="block font-medium mb-2 text-gray-700">
              🎥 Video Links
            </label>
            {formData.videoLinks.map((link, index) => (
              <div key={index} className="flex gap-2 mb-2">
                <input
                  type="text"
                  value={link}
                  onChange={(e) => handleVideoChange(index, e.target.value)}
                  placeholder={`Video Link ${index + 1}`}
                  className="flex-1 p-2 border rounded-lg"
                  required
                />
                {formData.videoLinks.length > 1 && (
                  <button
                    type="button"
                    onClick={() => removeVideoField(index)}
                    className="bg-red-500 text-white px-3 py-1 rounded-lg hover:bg-red-600"
                  >
                    ✖
                  </button>
                )}
              </div>
            ))}
            <button
              type="button"
              onClick={addVideoField}
              className="mt-2 text-blue-600 font-medium hover:underline"
            >
              ➕ Add Another Link
            </button>
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
          >
            Update Course
          </button>
        </form>
      </div>
    </div>
  );
}
