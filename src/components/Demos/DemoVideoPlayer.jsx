import { useRef, useState, useEffect } from "react";
import screenfull from "screenfull";
import {
  IconPlayerPlay,
  IconPlayerPause,
  IconVolume,
  IconVolumeOff,
  IconMaximize,
  IconMinimize,
} from "@tabler/icons-react";
import { Group, Slider, Text, ActionIcon, Box } from "@mantine/core";
import GCSLoadingSkeleton from "./GCSLoadingSkeleton";

const DemoVideoPlayer = ({
  videoUrl,
  height = "500px",
  title = "Demo Video",
  isLoading = false,
}) => {
  const videoRef = useRef(null);
  const containerRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(1);
  const [isMuted, setIsMuted] = useState(false);
  const [showControls, setShowControls] = useState(true);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  };

  const handlePlayPause = async () => {
  const video = videoRef.current;

  // No element or no src → don't attempt to play
  if (!video || !videoUrl) {
    console.warn("No video source available:", videoUrl);
    return;
  }

  // Optional: avoid play before metadata is loaded
  if (video.readyState === 0) {
    // Force load; browser will start fetching the source
    video.load();
    return;
  }

  try {
    if (video.paused) {
      await video.play();
      setIsPlaying(true);
    } else {
      video.pause();
      setIsPlaying(false);
    }
  } catch (err) {
    console.error("Error playing video:", err);
  }
};

  const handleSeek = (value) => {
    const time = (value / 100) * duration;
    videoRef.current.currentTime = time;
    setCurrentTime(time);
  };

  const handleVolumeChange = (value) => {
    const vol = value / 100;
    videoRef.current.volume = vol;
    setVolume(vol);
    setIsMuted(vol === 0);
  };

  const toggleMute = () => {
    if (isMuted) {
      videoRef.current.volume = volume || 0.5;
      setIsMuted(false);
    } else {
      videoRef.current.volume = 0;
      setIsMuted(true);
    }
  };

  const toggleFullscreen = () => {
    if (screenfull.isEnabled) {
      if (isFullscreen) {
        screenfull.exit();
      } else {
        screenfull.request(containerRef.current);
      }
      setIsFullscreen(!isFullscreen);
    }
  };

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const updateTime = () => setCurrentTime(video.currentTime);
    const updateDuration = () => setDuration(video.duration);

    video.addEventListener("timeupdate", updateTime);
    video.addEventListener("loadedmetadata", updateDuration);
    video.addEventListener("ended", () => setIsPlaying(false));

    return () => {
      video.removeEventListener("timeupdate", updateTime);
      video.removeEventListener("loadedmetadata", updateDuration);
      video.removeEventListener("ended", () => setIsPlaying(false));
    };
  }, []);

  // Auto hide controls
  useEffect(() => {
    let timeout;
    if (isPlaying) {
      timeout = setTimeout(() => setShowControls(false), 3000);
    }
    return () => clearTimeout(timeout);
  }, [isPlaying, currentTime]);

  // Show loading skeleton while fetching GCS URL
  if (isLoading || !videoUrl) {
    return (
      <Box
        style={{
          width: "100%",
          height,
          borderRadius: "16px",
          overflow: "hidden",
        }}
      >
        <GCSLoadingSkeleton type="video" title="Loading video..." />
      </Box>
    );
  }

  return (
    <Box
      ref={containerRef}
      style={{
        position: "relative",
        width: "100%",
        height,
        background: "#000",
        borderRadius: "16px",
        overflow: "hidden",
        cursor: showControls ? "default" : "none",
        boxShadow: "0 10px 30px rgba(0,0,0,0.6)",
      }}
      onMouseMove={() => setShowControls(true)}
      onMouseLeave={() => isPlaying && setShowControls(false)}
    >
      <video
        ref={videoRef}
        src={videoUrl}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "contain",
        }}
        onClick={handlePlayPause}
      />

      {/* Custom Controls Overlay */}
      <Box
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          background: "linear-gradient(transparent, rgba(0,0,0,0.8))",
          padding: "40px 20px 20px",
          transition: "opacity 0.3s",
          opacity: showControls ? 1 : 0,
          pointerEvents: showControls ? "all" : "none",
        }}
      >
        {/* Progress Bar */}
        <Slider
          value={(currentTime / duration) * 100 || 0}
          onChange={handleSeek}
          size="sm"
          radius="xl"
          color="blue"
          styles={{
            thumb: { borderWidth: 3, height: 16, width: 16 },
            track: { backgroundColor: "#333" },
            bar: { background: "linear-gradient(to right, #4f46e5, #7c3aed)" },
          }}
          mb="md"
        />

        <Group justify="space-between" align="center">
          <Group gap="md">
            {/* Play/Pause */}
            <ActionIcon
              size="lg"
              // variant="filled"
              // color="white"
              onClick={handlePlayPause}
            >
              {isPlaying ? (
                <IconPlayerPause size={24} />
              ) : (
                <IconPlayerPlay size={24} />
              )}
            </ActionIcon>

            {/* Volume */}
            <Group gap={5} align="center" w={120}>
              <ActionIcon
                size="md"
                variant="subtle"
                // color="white"
                onClick={toggleMute}
              >
                {isMuted || volume === 0 ? (
                  <IconVolumeOff size={20} />
                ) : (
                  <IconVolume size={20} />
                )}
              </ActionIcon>
              <Slider
                value={isMuted ? 0 : volume * 100}
                onChange={handleVolumeChange}
                size="xs"
                color="gray"
                w={80}
              />
            </Group>

            {/* Time */}
            <Text size="sm" c="white" fw={500}>
              {formatTime(currentTime)} / {formatTime(duration)}
            </Text>
          </Group>

          <Group gap="sm">
            <Text
              size="sm"
              c="white"
              fw={600}
              style={{ minWidth: "200px", textAlign: "center" }}
            >
              {title}
            </Text>

            {/* Fullscreen */}
            <ActionIcon
              size="lg"
              // variant="filled"
              // color="white"
              onClick={toggleFullscreen}
            >
              {isFullscreen ? (
                <IconMinimize size={22} />
              ) : (
                <IconMaximize size={22} />
              )}
            </ActionIcon>
          </Group>
        </Group>
      </Box>

      {/* Big Center Play Button */}
      {!isPlaying && (
        <Box
          style={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            pointerEvents: "none",
          }}
        >
          <ActionIcon
            size={90}
            radius={100}
            color="rgba(0,0,0,0.6)"
            onClick={handlePlayPause}
          >
            <IconPlayerPlay size={50} color="white" />
          </ActionIcon>
        </Box>
      )}
    </Box>
  );
};

export default DemoVideoPlayer;
