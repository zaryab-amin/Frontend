import { apiSlice } from "../../config/apiSlice";

export const purchaseQuizApiSlice = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    createQuizPurchase: builder.mutation({
      query: (body) => ({
        url: "/purchase-quiz/",
        method: "POST",
        body: { ...body },
      }),
    }),
    verifyQuizPayment: builder.mutation({
      query: (body) => ({
        url: "/purchase-quiz/verify-payment",
        method: "PUT",
        body: { ...body },
      }),
    }),
    getPurchasedQuizzes: builder.query({
      query: () => "/purchase-quiz/",
      keepUnusedDataFor: 5,
      cacheStrategy: "cache-first",
    }),
  }),
});

export const {
  useCreateQuizPurchaseMutation,
  useVerifyQuizPaymentMutation,
  useGetPurchasedQuizzesQuery,
} = purchaseQuizApiSlice;
