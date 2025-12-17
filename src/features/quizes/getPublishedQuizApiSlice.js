import { apiSlice } from "../../config/apiSlice";

export const quizApiSlice = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getPublishedQuiz: builder.query({
      query: () => "/quiz/published_quiz/",
      keepUnusedDataFor: 5,
    }),
  }),
});

export const { useGetPublishedQuizQuery } = quizApiSlice;
