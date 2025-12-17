import { apiSlice } from "../../config/apiSlice";

export const courseApiSlice = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getCourseById: builder.query({
      query: (id) => `/course/${id}`,
      keepUnusedDataFor: 5,
    }),
  }),
});

export const { useGetCourseByIdQuery } = courseApiSlice;
