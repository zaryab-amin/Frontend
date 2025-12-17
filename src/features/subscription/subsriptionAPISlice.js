import { apiSlice } from "../../config/apiSlice";

export const subscriptionApiSlice = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    createSubscription: builder.mutation({
      query: (body) => ({
        url: "/subscription/create",
        method: "POST",
        body: { ...body },
      }),
    }),
    verifySubscription: builder.mutation({
      query: (body) => ({
        url: "/subscription/verify-subscription",
        method: "PUT",
        body: { ...body },
      }),
    }),
    verifyUpdateSubscription: builder.mutation({
      query: (body) => ({
        url: "/subscription/verify-update-subscription",
        method: "PUT",
        body: { ...body },
      }),
    }),
    updateSubscription: builder.mutation({
      query: (body) => ({
        url: "/subscription/update-subscription",
        method: "PUT",
        body: { ...body },
      }),
    }),
  }),
});

export const {
  useCreateSubscriptionMutation,
  useVerifySubscriptionMutation,
  useUpdateSubscriptionMutation,
  useVerifyUpdateSubscriptionMutation,
} = subscriptionApiSlice;
