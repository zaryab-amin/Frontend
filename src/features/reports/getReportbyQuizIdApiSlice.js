import { apiSlice } from "../../config/apiSlice";

export const reportApiSlice = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getReportsByQuizId: builder.query({
      query: (id) => `/report/quiz/${id}`,
      keepUnusedDataFor: 5,
    }),
  }),
});

export const { useGetReportsByQuizIdQuery } = reportApiSlice;
