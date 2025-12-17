import axios from "axios";
import { useQuery } from "@tanstack/react-query";

// Get request function
const getRequest = async (url) => {
  const token = localStorage.getItem("token");

  try {
    const response = await axios.get(url, {
      withCredentials: true,
      headers: {
        "ngrok-skip-browser-warning": true,
        authorization: `Bearer ${token}`, // Add Bearer token
      },
    });

    return response.data;
  } catch (error) {
    throw error;
  }
};

// Custom hook for GET request
export const useGetAPI = (url) => {
  const { data, error, isLoading, isSuccess, isError } = useQuery(
    [url],
    () => getRequest(url),
    {
      onError: () => {
        console.error("An error occurred during the GET request");
      },
      onSuccess: () => {
        console.log("GET request successful");
      },
    }
  );

  return {
    data,
    isError,
    isSuccess,
    error,
    isLoading,
  };
};

export default useGetAPI;
