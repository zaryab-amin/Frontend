import { apiSlice } from "../../config/apiSlice";

export const examApiSlice = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    startExam: builder.query({
      query: (id) => `/exam/${id}`,
      keepUnusedDataFor: 5,
    }),
  }),
});

export const { useStartExamQuery } = examApiSlice;
