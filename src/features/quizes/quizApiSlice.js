import { apiSlice } from "../../config/apiSlice";

export const quizApiSlice = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getQuizesByUser: builder.query({
      query: () => "/quiz/quiz_by_user",
      keepUnusedDataFor: 5,
    }),
    getQuizInvitesByUser: builder.query({
      query: () => `/invites/`,
      keepUnusedDataFor: 5,
      cacheStrategy: "cache-first",
    }),
  }),
});

export const { useGetQuizesByUserQuery, useGetQuizInvitesByUserQuery } =
  quizApiSlice;
