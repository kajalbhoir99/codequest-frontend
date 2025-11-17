import React, { useState } from "react";
import axios from "axios";

export default function InstructorCreateCourse() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState(0); // 💰 new state
  const [videoLinks, setVideoLinks] = useState([""]);
  const [message, setMessage] = useState("");

  const token = localStorage.getItem("token");

  const handleAddLink = () => setVideoLinks([...videoLinks, ""]);
  const handleLinkChange = (i, val) => {
    const updated = [...videoLinks];
    updated[i] = val;
    setVideoLinks(updated);
  };
  const handleRemoveLink = (i) =>
    setVideoLinks(videoLinks.filter((_, idx) => idx !== i));

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post(
        "http://localhost:4000/api/instructor/create-course",
        { title, description, price, videoLinks },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setMessage("✅ Course created successfully!");
      setTitle("");
      setDescription("");
      setPrice(0);
      setVideoLinks([""]);
    } catch (err) {
      console.error(err);
      setMessage(err.response?.data?.message || "Error creating course");
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-900 text-white">
      <div className="bg-gray-800 p-8 rounded-xl shadow-lg w-[420px]">
        <h2 className="text-2xl font-bold mb-6 text-center text-yellow-400">
          🎥 Create New Course
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Title */}
          <input
            type="text"
            placeholder="Course Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full p-2 rounded-md border border-gray-500 text-black"
            required
          />

          {/* Description */}
          <textarea
            placeholder="Course Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full p-2 rounded-md border border-gray-500 text-black"
            required
          />

          

          {/* Video Links */}
          <div>
            <label className="block mb-2 font-semibold text-yellow-300">
              Video Links
            </label>
            {videoLinks.map((link, i) => (
              <div key={i} className="flex gap-2 mb-2">
                <input
                  type="url"
                  placeholder={`Video Link ${i + 1}`}
                  value={link}
                  onChange={(e) => handleLinkChange(i, e.target.value)}
                  className="flex-1 p-2 rounded-md border border-gray-500 text-black"
                />
                {videoLinks.length > 1 && (
                  <button
                    type="button"
                    onClick={() => handleRemoveLink(i)}
                    className="bg-red-500 hover:bg-red-600 px-3 rounded text-white"
                  >
                    ✕
                  </button>
                )}
              </div>
            ))}
            <button
              type="button"
              onClick={handleAddLink}
              className="text-yellow-300 text-sm hover:underline"
            >
              ➕ Add another link
            </button>
          </div>
          {/* 💰 Price */}
          <input
            type="number"
            placeholder="Course Price (₹) — 0 for Free"
            value={price}
            onChange={(e) => setPrice(Number(e.target.value))}
            className="w-full p-2 rounded-md border border-gray-500 text-black"
            min="0"
            required
          />

          {/* Submit */}
          <button
            type="submit"
            className="w-full bg-yellow-400 text-black py-2 rounded-md font-semibold hover:bg-yellow-500"
          >
            Create Course
          </button>
        </form>

        {message && <p className="text-center mt-4">{message}</p>}
      </div>
    </div>
  );
}
