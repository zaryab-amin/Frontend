import { apiSlice } from "../../config/apiSlice";

export const templateApiSlice = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getTemplateById: builder.query({
      query: (id) => `/template/${id}`,
      keepUnusedDataFor: 5,
    }),
  }),
});

export const { useGetTemplateByIdQuery } = templateApiSlice;
