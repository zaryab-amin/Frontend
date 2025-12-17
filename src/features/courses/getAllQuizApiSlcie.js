import { apiSlice } from "../../config/apiSlice";

export const courseApiSlice = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getAllCourses: builder.query({
      query: () => "/course/",
      keepUnusedDataFor: 5,
      cacheStrategy: "cache-first",
    }),
    getCourseInvitesByUser: builder.query({
      query: () => `/invites/course`,
      keepUnusedDataFor: 5,
      cacheStrategy: "cache-first",
    }),
  }),
});

export const { useGetAllCoursesQuery, useGetCourseInvitesByUserQuery } =
  courseApiSlice;
