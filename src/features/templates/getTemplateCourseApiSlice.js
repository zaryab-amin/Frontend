import { apiSlice } from "../../config/apiSlice";

export const templateApiSlice = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getCourseTemplatesByUser: builder.query({
      query: () => "/course-template/template_by_user/",
      keepUnusedDataFor: 5,
    }),
  }),
});

export const { useGetCourseTemplatesByUserQuery } = templateApiSlice;
