import { apiSlice } from "../../config/apiSlice";

export const courseApiSlice = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    createCourseByTemplate: builder.mutation({
      query: (body) => ({
        url: "/course-template/create_course_by_template",
        method: "POST",
        body: { ...body },
      }),
    }),
  }),
});

export const { useCreateCourseByTemplateMutation } = courseApiSlice;
