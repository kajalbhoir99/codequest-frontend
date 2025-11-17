// src/pages/PaymentSuccess.jsx
import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate, useLocation } from "react-router-dom";

export default function PaymentSuccess() {
  const [loading, setLoading] = useState(true);
  const [msg, setMsg] = useState("");
  const navigate = useNavigate();
  const location = useLocation();
  const token = localStorage.getItem("token");

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const courseId = params.get("courseId");
    if (!courseId) {
      setMsg("No courseId found.");
      setLoading(false);
      return;
    }

    const verify = async () => {
      try {
        const res = await axios.post(
          `${import.meta.env.VITE_API_URL}/payment/verify-payment`,
          { courseId },
          { headers: { Authorization: `Bearer ${token}` } }
        );
        setMsg(res.data.message || "Enrolled successfully");
      } catch (err) {
        console.error(err);
        setMsg(err.response?.data?.message || "Verification failed");
      } finally {
        setLoading(false);
        // redirect to student dashboard or their enrollments after short delay
        setTimeout(() => navigate("/student-dashboard"), 1500);
      }
    };
    verify();
  }, [location.search, navigate, token]);

  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="p-8 bg-white rounded shadow text-center">
        {loading ? <p>Verifying payment and enrolling you...</p> : <p>{msg}</p>}
      </div>
    </div>
  );
}
