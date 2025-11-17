import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function AuthForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("student"); // default role
  const [msg, setMsg] = useState("");

  const navigate = useNavigate();

  // ✅ LOGIN
  async function handleLogin(e) {
    e.preventDefault();
    try {
      const res = await axios.post(import.meta.env.VITE_API_URL + "/auth/login", {
        email,
        password,
      });

      const { token, role } = res.data;
      localStorage.setItem("token", token);
      localStorage.setItem("role", role);

      setMsg("✅ Logged in successfully");

      // 🚀 Redirect based on role
      if (role === "student") navigate("/student/dashboard");
      else if (role === "instructor") navigate("/instructor/dashboard");
      else if (role === "admin") navigate("/admin/dashboard");
    } catch (err) {
      setMsg(err?.response?.data?.message || "❌ Login failed");
    }
  }

  // ✅ SIGNUP
  async function handleSignup() {
    try {
      const res = await axios.post(import.meta.env.VITE_API_URL + "/auth/signup", {
        name,
        email,
        password,
        role,
      });

      const { token } = res.data;
      localStorage.setItem("token", token);
      localStorage.setItem("role", role);

      setMsg("✅ Account created successfully");

      // 🚀 Redirect based on role
      if (role === "student") navigate("/student/dashboard");
      else if (role === "instructor") navigate("/instructor/dashboard");
      else if (role === "admin") navigate("/admin/dashboard");
    } catch (err) {
      setMsg(err?.response?.data?.message || "❌ Signup failed");
    }
  }

  return (
    <div className="max-w-md mx-auto bg-white p-6 rounded shadow mt-10">
      <h2 className="text-xl font-semibold mb-4 text-center text-indigo-700">
        Login / Signup
      </h2>

      {msg && (
        <div
          className={`mb-3 text-sm ${
            msg.includes("❌") ? "text-red-600" : "text-green-600"
          }`}
        >
          {msg}
        </div>
      )}

      <form onSubmit={handleLogin}>
        <label className="block mb-2">
          Name (for Signup)
          <input
            className="w-full border p-2 rounded"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Enter full name"
          />
        </label>

        <label className="block mb-2">
          Email
          <input
            className="w-full border p-2 rounded"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter email"
            required
          />
        </label>

        <label className="block mb-2">
          Password
          <input
            type="password"
            className="w-full border p-2 rounded"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter password"
            required
          />
        </label>

        <label className="block mb-4">
          Role
          <select
            className="w-full border p-2 rounded"
            value={role}
            onChange={(e) => setRole(e.target.value)}
          >
            <option value="student">Student</option>
            <option value="instructor">Instructor</option>
            <option value="admin">Admin</option>
          </select>
        </label>

        <div className="flex gap-2 justify-center">
          <button
            className="px-4 py-2 bg-indigo-600 text-white rounded"
            type="submit"
          >
            Login
          </button>

          <button
            type="button"
            className="px-4 py-2 bg-gray-200 rounded"
            onClick={handleSignup}
          >
            Signup
          </button>
        </div>
      </form>
    </div>
  );
}
