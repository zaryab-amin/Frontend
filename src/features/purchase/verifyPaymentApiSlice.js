import { apiSlice } from "../../config/apiSlice";

export const purchaseApiSlice = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    verifyPayment: builder.mutation({
      query: (body) => ({
        url: "/purchase/verify-payment",
        method: "PUT",
        body: { ...body },
      }),
    }),
  }),
});

export const { useVerifyPaymentMutation } = purchaseApiSlice;
