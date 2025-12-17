import { apiSlice } from "../../config/apiSlice";

export const quizApiSlice = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    createQuizByTemplate: builder.mutation({
      query: (body) => ({
        url: "/quiz/create_quiz_by_template",
        method: "POST",
        body: { ...body },
      }),
    }),
  }),
});

export const { useCreateQuizByTemplateMutation } = quizApiSlice;
