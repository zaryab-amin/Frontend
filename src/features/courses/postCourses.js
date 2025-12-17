import { apiSlice } from "../../config/apiSlice";

export const courseApiSlice = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    createCourse: builder.mutation({
      query: (credentials) => ({
        url: "/course/create",
        method: "POST",
        body: credentials,
      }),
    }),
    generateLectureByAI: builder.mutation({
      query: (credentials) => ({
        url: "/course/generate-lecture-by-ai",
        method: "POST",
        body: credentials,
      }),
    }),
    shareCourse: builder.mutation({
      query: (body) => ({
        url: "/course/share_course",
        method: "POST",
        body: { ...body },
      }),
    }),
  }),
});

export const {
  useCreateCourseMutation,
  useGenerateLectureByAIMutation,
  useShareCourseMutation,
} = courseApiSlice;
