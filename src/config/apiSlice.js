import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { setCredentials, logOut } from "../features/auth/authSlice";
import { API_URL } from "./api";

const baseQuery = fetchBaseQuery({
  baseUrl: `${API_URL}`,
  credentials: "include",
  prepareHeaders: (headers, { getState }) => {
    const token = getState().auth.token;
    console.log("organization------------------->", token);
    if (token) {
      // headers.set("Cookie", token);
      headers.set("authorization", `Bearer ${token}`);
    }
    return headers;
  },
});

const baseQueryWithReauth = async (args, api, extraOptions) => {
  const { auth } = api.getState();

  const userData = JSON.parse(localStorage.getItem("user"));

  if (userData) {
    const tokenObject = userData.token;

    const currentTime = new Date();

    const tokenExpirationTime = new Date(tokenObject.expiresIn);

    if (currentTime > tokenExpirationTime) {
      console.log("Token has expired, logging out");
      localStorage.removeItem("user");
      api.dispatch(logOut());
      window.location.href = "/";
      return;
    }
  }

  let result = await baseQuery(args, api, extraOptions);

  if (result?.error?.originalStatus === 401) {
    const refreshToken = await baseQuery(
      "/auth/refresh-token",
      api,
      extraOptions
    );
    if (refreshToken?.data) {
      const user = auth.user;
      api.dispatch(setCredentials({ ...refreshToken.data, user }));

      result = await baseQuery(args, api, extraOptions);
    } else {
      console.log("Refresh token failed, logging out");
      api.dispatch(logOut());
      window.location.href = "/";
    }
  }

  return result;
};

export const apiSlice = createApi({
  baseQuery: baseQueryWithReauth,
  endpoints: (builder) => ({}),
});
