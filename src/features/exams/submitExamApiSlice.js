import { apiSlice } from "../../config/apiSlice";

export const examApiSlice = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    submitExam: builder.mutation({
      query: (body) => ({
        url: "/exam/",
        method: "POST",
        body: { ...body },
      }),
    }),
  }),
});

export const { useSubmitExamMutation } = examApiSlice;
