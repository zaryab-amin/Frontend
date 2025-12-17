import { apiSlice } from "../../config/apiSlice";

export const courseApiSlice = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    requestForCourse: builder.mutation({
      query: (body) => ({
        url: "/request-courses/",
        method: "POST",
        body: { ...body },
      }),
    }),
    getAllCoursesRequests: builder.query({
      query: (options) => {
        const { page, limit, search } = options;
        console.log("page: " + page);
        console.log("limit: " + limit);
        return {
          url: "/request-courses/",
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
  }),
});

export const { useRequestForCourseMutation, useGetAllCoursesRequestsQuery } =
  courseApiSlice;
