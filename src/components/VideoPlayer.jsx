import React, { useEffect, useRef } from "react";
import axios from "axios";

export default function VideoPlayer({ courseId, videoUrl, videoIndex }) {
  const videoRef = useRef(null);
  const token = localStorage.getItem("token");

  // Simple throttle
  const throttle = (fn, delay = 2000) => {
    let last = 0;
    return (...args) => {
      let now = Date.now();
      if (now - last >= delay) {
        last = now;
        fn(...args);
      }
    };
  };

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const sendProgress = throttle(async () => {
      const watched = Math.floor(video.currentTime);
      const total = Math.floor(video.duration || 0);
      if (!total) return;

      try {
        await axios.post(
          `${import.meta.env.VITE_API_URL}/student/update-progress`,
          { courseId, videoIndex, watchedSeconds: watched, totalSeconds: total },
          { headers: { Authorization: `Bearer ${token}` } }
        );
      } catch (err) {
        console.warn("Progress update failed", err);
      }
    });

    video.addEventListener("timeupdate", sendProgress);
    video.addEventListener("ended", sendProgress);

    return () => {
      video.removeEventListener("timeupdate", sendProgress);
      video.removeEventListener("ended", sendProgress);
    };
  }, [courseId, videoIndex]);

  return (
    <video
      ref={videoRef}
      controls
      src={videoUrl}
      style={{ width: "100%", borderRadius: "8px" }}
    />
  );
}
