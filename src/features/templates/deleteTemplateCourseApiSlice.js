import { apiSlice } from "../../config/apiSlice";

export const templateApiSlice = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    deleteCourseTemplate: builder.mutation({
      query: (id) => ({
        url: `/course-template/delete/${id}`,
        method: "DELETE",
      }),
    }),
    deleteQuizTemplate: builder.mutation({
      query: (id) => ({
        url: `/template/delete/${id}`,
        method: "DELETE",
      }),
    }),
  }),
});

export const {
  useDeleteCourseTemplateMutation,
  useDeleteQuizTemplateMutation,
} = templateApiSlice;
