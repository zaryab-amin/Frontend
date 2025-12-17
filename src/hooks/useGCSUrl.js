import { useState, useEffect } from "react";
import { api } from "../config/api";
import { API_URL } from "../config";

/**
 * Custom hook to fetch GCS signed URLs with loading state
 * Handles the loading state while fetching signed URLs from GCS
 * 
 * @param {string|null|undefined} gcsPath - The GCS path or URL to fetch
 * @param {string} type - 'video' or 'document'
 * @returns {object} - { url: string|null, isLoading: boolean, error: Error|null }
 */
export const useGCSUrl = (gcsPath, type = "video") => {
  const [url, setUrl] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    // Reset state when gcsPath changes
    setUrl(null);
    setIsLoading(true);
    setError(null);

    // Extract URL if gcsPath is an object (e.g., { url: "...", ytId: "..." })
    let actualPath = gcsPath;
    if (gcsPath && typeof gcsPath === "object" && gcsPath.url) {
      actualPath = gcsPath.url;
    }

    // If no path provided, set loading to false immediately
    if (!actualPath) {
      setIsLoading(false);
      return;
    }

    // Fetch signed URL or verify existing URL
    fetchSignedUrl();

    async function fetchSignedUrl() {
      try {
        // Check if the path is already a full URL
        // Add safety check to ensure actualPath is a string before calling startsWith
        const isFullUrl = typeof actualPath === "string" && 
          actualPath && // ✅ Added truthy check to prevent startsWith on empty string
          (actualPath.startsWith("http://") || actualPath.startsWith("https://"));

        if (isFullUrl) {
          // If it's already a URL, add a small delay to show loading state
          // This ensures users see the loading indicator instead of empty state
          // GCS URLs might take a moment to become accessible
          await new Promise((resolve) => setTimeout(resolve, 300));
          setUrl(actualPath);
          setIsLoading(false);
        } else {
          // If it's a path, fetch the signed URL from API
          // Uncomment and adjust if you have such an endpoint:
          /*
          const response = await api.post(`${API_URL}/demo/get-signed-url`, {
            path: actualPath,
            type: type
          });
          setUrl(response.data.signedUrl);
          setIsLoading(false);
          */
          
          // For now, if it's not a full URL, treat it as-is but log a warning
          console.warn("GCS path provided but not a full URL:", actualPath);
          setUrl(actualPath); // Fallback: use as-is
          setIsLoading(false);
        }
      } catch (err) {
        console.error("Error fetching GCS URL:", err);
        setError(err);
        setIsLoading(false);
      }
    }
  }, [gcsPath, type]);

  return { url, isLoading, error };
};

