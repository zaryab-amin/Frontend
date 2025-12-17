import { apiSlice } from "../../config/apiSlice";

export const courseApiSlice = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    subscribeCourse: builder.mutation({
      query: (body) => ({
        url: "/course/subscribe",
        method: "POST",
        body: { ...body },
      }),
    }),
  }),
});

export const { useSubscribeCourseMutation } = courseApiSlice;
