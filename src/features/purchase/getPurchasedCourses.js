import { apiSlice } from "../../config/apiSlice";

export const purchaseApiSlice = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getPurchasedCourses: builder.query({
      query: () => "/purchase/",
      keepUnusedDataFor: 5,
      cacheStrategy: "cache-first",
    }),
  }),
});

export const { useGetPurchasedCoursesQuery } = purchaseApiSlice;
