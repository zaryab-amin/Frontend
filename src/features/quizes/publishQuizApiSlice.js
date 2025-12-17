import { apiSlice } from "../../config/apiSlice";

export const quizApiSlice = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    publishQuiz: builder.mutation({
      query: (body) => ({
        url: "/quiz/publish/",
        method: "PUT",
        body: { ...body },
      }),
    }),
    shareQuiz: builder.mutation({
      query: (body) => ({
        url: "/quiz/share_quiz/",
        method: "POST",
        body: { ...body },
      }),
    }),
  }),
});

export const { usePublishQuizMutation, useShareQuizMutation } = quizApiSlice;
