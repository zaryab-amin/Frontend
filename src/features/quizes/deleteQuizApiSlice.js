import { apiSlice } from "../../config/apiSlice";

export const quizApiSlice = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    deleteQuiz: builder.mutation({
      query: (id) => ({
        url: `/quiz/delete/${id}`,
        method: "DELETE",
      }),
    }),
  }),
});

export const { useDeleteQuizMutation } = quizApiSlice;
