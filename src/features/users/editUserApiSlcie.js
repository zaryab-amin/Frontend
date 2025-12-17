import { apiSlice } from "../../config/apiSlice";

export const userApiSlice = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    editUser: builder.mutation({
      query: (body) => ({
        url: "/users/update",
        method: "PUT",
        body: { ...body },
      }),
    }),
    editUserStatus: builder.mutation({
      query: (body) => ({
        url: "/auth/update-status",
        method: "PUT",
        body: { ...body },
      }),
    }),
  }),
});

export const { useEditUserMutation, useEditUserStatusMutation } = userApiSlice;
