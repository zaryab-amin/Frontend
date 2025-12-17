import { apiSlice } from "../../config/apiSlice";

export const reportApiSlice = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getReportById: builder.query({
      query: (id) => `/report/${id}`,
      keepUnusedDataFor: 5,
    }),
  }),
});

export const { useGetReportByIdQuery } = reportApiSlice;
