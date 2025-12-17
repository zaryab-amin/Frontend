import { apiSlice } from "../../config/apiSlice";

export const quizApiSlice = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getPublishQuizesByUser: builder.query({
      query: () => "/quiz/published_quiz_by_user/",
      keepUnusedDataFor: 5,
    }),
    getPremiumQuizzes: builder.query({
      query: () => "/quiz/premium_quiz/",
      keepUnusedDataFor: 5,
    }),
  }),
});

export const { useGetPublishQuizesByUserQuery, useGetPremiumQuizzesQuery } =
  quizApiSlice;
