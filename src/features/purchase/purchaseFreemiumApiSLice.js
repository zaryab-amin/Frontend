import { apiSlice } from "../../config/apiSlice";

export const purchaseApiSlice = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    purchaseFreemium: builder.mutation({
      query: (body) => ({
        url: "/purchase/purchase-freemium-course",
        method: "PUT",
        body: { ...body },
      }),
    }),
  }),
});

export const { usePurchaseFreemiumMutation } = purchaseApiSlice;
