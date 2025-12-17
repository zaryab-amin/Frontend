import { apiSlice } from "../../config/apiSlice";

export const courseApiSlice = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    deleteCourse: builder.mutation({
      query: (id) => ({
        url: `/course/delete/${id}`,
        method: "DELETE",
      }),
    }),
    getCourses: builder.query({
      query: () => "/course/course_by_user/",
      keepUnusedDataFor: 5,
    }),
  }),
});

export const { useDeleteCourseMutation, getCourses } = courseApiSlice;
