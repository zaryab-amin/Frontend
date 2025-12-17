import { apiSlice } from "../../config/apiSlice";

export const screenshotApiSlice = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    postScreenShot: builder.mutation({
      query: (body) => ({
        url: "/screenshot/",
        method: "POST",
        body: { ...body },
      }),
    }),
  }),
});

export const { usePostScreenShotMutation } = screenshotApiSlice;
