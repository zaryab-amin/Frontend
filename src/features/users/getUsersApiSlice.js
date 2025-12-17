import { apiSlice } from "../../config/apiSlice";

export const userApiSlice = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getAllUsers: builder.query({
      query: (options) => {
        const { page, limit, search } = options;
        console.log("page: " + page);
        console.log("limit: " + limit);
        return {
          url: "/users/",
          params: {
            page: page,
            limit: limit,
            search: search,
          },
        };
      },
      keepUnusedDataFor: 5,
      cacheStrategy: "cache-first",
    }),
    getClientUsers: builder.query({
      query: (options) => {
        return {
          url: "/users/client-users",
        };
      },
      keepUnusedDataFor: 5,
      cacheStrategy: "cache-first",
    }),
  }),
});

export const { useGetAllUsersQuery, useGetClientUsersQuery } = userApiSlice;
