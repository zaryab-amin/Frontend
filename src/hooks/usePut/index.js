import axios from "axios";
import { useMutation } from "@tanstack/react-query";

const putRequest = async (data, url) => {
  const token = localStorage.getItem("token");

  console.log("DATA", data);
  console.log("URL", url);
  try {
    const response = await axios.put(url, data, {
      withCredentials: true,
      headers: {
        "ngrok-skip-browser-warning": true,
        ...(token && { authorization: `Bearer ${token}` }),
      },
    });

    return response.data;
  } catch (error) {
    console.error("Error in PUT request:", error.response || error.message);
    throw error;
  }
};

export const usePutAPI = (url) => {
  const { mutate, error, isLoading, isSuccess, isError, data } = useMutation(
    (body) => putRequest(body, url),
    {
      onError: (error) => {
        console.error("An error occurred during the PUT request.", error);
      },
      onSuccess: (data) => {
        console.log("PUT request successful.", data);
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

export default usePutAPI;
