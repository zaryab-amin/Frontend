import { apiSlice } from "../../config/apiSlice";

export const templateApiSlice = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    editTemplate: builder.mutation({
      query: (body) => ({
        url: "/template/",
        method: "PUT",
        body: { ...body },
      }),
    }),
  }),
});

export const { useEditTemplateMutation } = templateApiSlice;
