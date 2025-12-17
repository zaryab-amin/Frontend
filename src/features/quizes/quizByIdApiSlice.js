import { apiSlice } from "../../config/apiSlice";

export const quizApiSlice = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getQuizesById: builder.query({
      query: (id) => `/quiz/${id}`,
      keepUnusedDataFor: 5,
    }),
  }),
});

export const { useGetQuizesByIdQuery } = quizApiSlice;
