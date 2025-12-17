import { apiSlice } from "../../config/apiSlice";

export const templateApiSlice = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getTemplatesByUser: builder.query({
      query: () => "/template/template_by_user/",
      keepUnusedDataFor: 5,
    }),
  }),
});

export const { useGetTemplatesByUserQuery } = templateApiSlice;
