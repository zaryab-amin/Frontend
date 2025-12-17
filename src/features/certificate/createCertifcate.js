import { apiSlice } from "../../config/apiSlice";

export const certificateApiSlice = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    postCertificate: builder.mutation({
      query: (credentials) => ({
        url: "/certificate/",
        method: "POST",
        body: { ...credentials },
      }),
    }),
  }),
});

export const { usePostCertificateMutation } = certificateApiSlice;
