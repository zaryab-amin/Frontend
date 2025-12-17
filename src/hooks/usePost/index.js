import axios from "axios";
import { useMutation } from "@tanstack/react-query";

const postRequest = async (data, url, onUploadProgress, cookie = true) => {
  const token = localStorage.getItem("token");

  console.log("DATA", data);
  try {
    const response = await axios.post(url, data, {
      withCredentials: cookie,
      headers: {
        "ngrok-skip-browser-warning": true,
        ...(token && { authorization: `Bearer ${token}` }),
      },
      onUploadProgress,
    });
    return response.data;
  } catch (error) {
    console.error("Error in POST request:", error.response || error.message);
    throw error;
  }
};

export const usePostAPI = (url, cookie = true) => {
  const { mutate, error, isLoading, isSuccess, isError, data } = useMutation(
    (body) => postRequest(body, url, undefined, cookie),
    {
      onError: (error) => {
        console.error("An error occurred during the POST request.", error);
      },
      onSuccess: (data) => {
        console.log("POST request successful.", data);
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

export default usePostAPI;
