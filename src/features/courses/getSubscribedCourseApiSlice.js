import { apiSlice } from "../../config/apiSlice";

export const courseApiSlice = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getSubscribedCourses: builder.query({
      query: () => "/course/subscribed-courses",
      keepUnusedDataFor: 5,
    }),
  }),
});

export const { useGetSubscribedCoursesQuery } = courseApiSlice;
