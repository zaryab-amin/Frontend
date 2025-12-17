import { apiSlice } from "../../config/apiSlice";

export const quizApiSlice = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    editQuiz: builder.mutation({
      query: (body) => ({
        url: "/quiz/",
        method: "PUT",
        body: { ...body },
      }),
    }),
  }),
});

export const { useEditQuizMutation } = quizApiSlice;
