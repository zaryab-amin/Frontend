import { apiSlice } from "../../config/apiSlice";

export const certificateApiSlice = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getCertificate: builder.query({
      query: (id) => `/certificate/${id}`,
      keepUnusedDataFor: 5,
    }),
    getCertificateByUser: builder.query({
      query: () => `/certificate/`,
      keepUnusedDataFor: 5,
    }),
  }),
});

export const { useGetCertificateQuery, useGetCertificateByUserQuery } =
  certificateApiSlice;
