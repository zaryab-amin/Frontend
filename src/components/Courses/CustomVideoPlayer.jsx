import { useRef, useState, useEffect } from "react";
import { useMutation } from "@tanstack/react-query";
import { api } from "../../config/api";
import { API_URL } from "../../config";

function CustomVideoPlayer({ height, video, lecture, purchaseId, setCourse }) {
  const videoRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  const { url } = video;

  const { mutate: updateLectureProgress } = useMutation(
    async (body) => {
      const response = await api.post(
        `${API_URL}/purchase/updateLectureProgress/${purchaseId}`,
        body
      );
      return response.data;
    },
    {
      onSuccess: (res) => {
        console.log("Lecture progress updated successfully:", res);
      },
      onError: (error) => {
        console.error("Error updating lecture progress:", error);
      },
    }
  );

  const updateCourseState = (progress, completedAt) => {
    setCourse((prevCourse) => {
      const updatedModules = prevCourse.modules.map((module) => ({
        ...module,
        lectures: module.lectures.map((lec) =>
          lec._id === lecture._id ? { ...lec, progress, completedAt } : lec
        ),
      }));
      return { ...prevCourse, modules: updatedModules };
    });
  };

  const handleTimeUpdate = () => {
    setCurrentTime(videoRef.current.currentTime);
  };

  const handleVideoLoaded = () => {
    setDuration(videoRef.current.duration);
  };

  const calculateProgress = () => {
    if (!videoRef.current) return;

    const progress = Math.floor(
      (videoRef.current.currentTime / videoRef.current.duration) * 100
    );
    updateLectureProgress({ lectureId: lecture._id, progress });
    updateCourseState(progress);
  };

  const handleVideoEnd = () => {
    setIsPlaying(false);
    const completedAt = new Date().toISOString();
    updateLectureProgress({
      lectureId: lecture._id,
      progress: 100,
      completedAt,
    });
    updateCourseState(100, completedAt);
    console.log("Lecture progress updated in state");
  };

  const handlePlayPause = () => {
    setIsPlaying(!videoRef.current.paused);
  };

  useEffect(() => {
    const video = videoRef.current;
    if (video) {
      video.addEventListener("play", handlePlayPause);
      video.addEventListener("pause", handlePlayPause);

      return () => {
        video.removeEventListener("play", handlePlayPause);
        video.removeEventListener("pause", handlePlayPause);
      };
    }
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      if (isPlaying && videoRef.current) {
        calculateProgress();
      }
    }, 60000); // Update progress every 1 minute

    return () => clearInterval(interval); // Cleanup on unmount
  }, [isPlaying]);

  return (
    <div
      className="relative bg-black rounded-2xl overflow-hidden"
      style={{ height: height, width: "100%" }}
    >
      <video
        ref={videoRef}
        onTimeUpdate={handleTimeUpdate}
        onLoadedMetadata={handleVideoLoaded}
        onEnded={handleVideoEnd}
        className="w-full h-full object-contain"
        src={url}
        type="video/mp4"
        controls // Add default browser controls
        preload="metadata"
      >
        Your browser does not support the video tag.
      </video>
    </div>
  );
}

export default CustomVideoPlayer;
