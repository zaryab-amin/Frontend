import { apiSlice } from "../../config/apiSlice";

export const courseApiSlice = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    changeCoursePrivacy: builder.mutation({
      query: (body) => ({
        url: "/course/change-privacy",
        method: "PUT",
        body: { ...body },
      }),
    }),
    changePublishStatus: builder.mutation({
      query: (body) => ({
        url: "/course/change-publish-status",
        method: "PUT",
        body: { ...body },
      }),
    }),
  }),
});

export const {
  useChangeCoursePrivacyMutation,
  useChangePublishStatusMutation,
} = courseApiSlice;
