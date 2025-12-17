import axios from "axios";
import { useMutation } from "@tanstack/react-query";

// Delete request function
const deleteRequest = async (url) => {
  console.log("URL", url);
  const response = await axios.delete(url, {
    withCredentials: true,
    headers: {
      "ngrok-skip-browser-warning": true,
    },
  });

  return response;
};

// Custom hook for DELETE request
export const useDeleteAPI = (url) => {
  const { mutate, error, isLoading, isSuccess, isError, data } = useMutation(
    () => deleteRequest(url),
    {
      onError: () => {
        console.error("An error occurred during the DELETE request");
      },
      onSuccess: () => {
        console.log("DELETE request successful");
      },
    }
  );

  return {
    mutate,
    data,
    isError,
    isSuccess,
    error,
    isLoading,
  };
};

export default useDeleteAPI;
