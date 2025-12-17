import { apiSlice } from "../../config/apiSlice";

export const courseApiSlice = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    markAsDone: builder.mutation({
      query: (body) => ({
        url: "/course/mark-as-done",
        method: "POST",
        body: { ...body },
      }),
    }),
    updateCourseProgress: builder.mutation({
      query: (body) => ({
        url: "/course/course-progress",
        method: "PUT",
        body: { ...body },
      }),
    }),
  }),
});

export const { useMarkAsDoneMutation, useUpdateCourseProgressMutation } =
  courseApiSlice;
