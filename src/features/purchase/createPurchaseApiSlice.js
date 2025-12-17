import { apiSlice } from "../../config/apiSlice";

export const purchaseApiSlice = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    createPurchase: builder.mutation({
      query: (body) => ({
        url: "/purchase/",
        method: "POST",
        body: { ...body },
      }),
    }),
  }),
});

export const { useCreatePurchaseMutation } = purchaseApiSlice;
