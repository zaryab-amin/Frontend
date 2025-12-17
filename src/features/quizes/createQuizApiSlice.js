import { apiSlice } from "../../config/apiSlice";

export const quizApiSlice = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    createQuiz: builder.mutation({
      query: (body) => ({
        url: "/quiz/",
        method: "POST",
        body: { ...body },
      }),
    }),
  }),
});

export const { useCreateQuizMutation } = quizApiSlice;
