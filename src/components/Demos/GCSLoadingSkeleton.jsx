import { Box, Center, Stack, Text, Loader, Skeleton } from "@mantine/core";
import { IconFileText, IconVideo } from "@tabler/icons-react";

/**
 * Reusable loading component for GCS content fetches
 * Shows a clean loading state with spinner and text
 */
const GCSLoadingSkeleton = ({ type = "video", title = "Loading content..." }) => {
  return (
    <Box
      style={{
        width: "100%",
        height: "100%",
        minHeight: "400px",
        background: "linear-gradient(135deg, #0f172a 0%, #1e293b 100%)",
        borderRadius: "16px",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Animated background shimmer effect */}
      <Box
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: "linear-gradient(90deg, transparent 0%, rgba(59, 130, 246, 0.1) 50%, transparent 100%)",
          animation: "shimmer 2s infinite",
        }}
      />

      <Center
        style={{
          width: "100%",
          height: "100%",
          position: "relative",
          zIndex: 1,
        }}
      >
        <Stack align="center" gap="lg">
          {/* Icon with pulse animation */}
          <Box
            style={{
              animation: "pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite",
            }}
          >
            {type === "video" ? (
              <IconVideo size={64} color="#3b82f6" strokeWidth={1.5} />
            ) : (
              <IconFileText size={64} color="#ef4444" strokeWidth={1.5} />
            )}
          </Box>

          {/* Spinner */}
          <Loader size="lg" color="blue" variant="bars" />

          {/* Loading text */}
          <Stack align="center" gap={4}>
            <Text
              size="lg"
              fw={600}
              c="white"
              style={{
                textShadow: "0 2px 10px rgba(0,0,0,0.5)",
              }}
            >
              {title}
            </Text>
            <Text
              size="sm"
              c="dimmed"
              style={{
                textShadow: "0 1px 5px rgba(0,0,0,0.3)",
              }}
            >
              Fetching from cloud storage...
            </Text>
          </Stack>
        </Stack>
      </Center>

      {/* Inline CSS for animations (add to your global CSS if preferred) */}
      <style>{`
        @keyframes shimmer {
          0% {
            transform: translateX(-100%);
          }
          100% {
            transform: translateX(100%);
          }
        }

        @keyframes pulse {
          0%, 100% {
            opacity: 1;
          }
          50% {
            opacity: 0.5;
          }
        }
      `}</style>
    </Box>
  );
};

export default GCSLoadingSkeleton;

