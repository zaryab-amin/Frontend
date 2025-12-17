import { apiSlice } from "../../config/apiSlice";

export const authApiSlice = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    login: builder.mutation({
      query: (credentials) => ({
        url: "/auth/login",
        method: "POST",
        body: { ...credentials },
      }),
    }),
    addBulkUsers: builder.mutation({
      query: (credentials) => ({
        url: "/auth/bulk-users",
        method: "POST",
        body: { ...credentials },
      }),
    }),
    organizationLogin: builder.mutation({
      query: (credentials) => ({
        url: "/organization/verify-login",
        method: "POST",
        body: { ...credentials },
      }),
    }),
    verifyLogin: builder.mutation({
      query: (credentials) => ({
        url: "/auth/verify-login",
        method: "POST",
        body: { ...credentials },
      }),
    }),
    verifyOrganizationLogin: builder.mutation({
      query: (credentials) => ({
        url: "/organization/login",
        method: "POST",
        body: { ...credentials },
      }),
    }),
    loginGoogle: builder.mutation({
      query: (credentials) => ({
        url: "/auth/login-google",
        method: "POST",
        body: { ...credentials },
      }),
    }),
    activateUser: builder.mutation({
      query: (credentials) => ({
        url: "/auth/verify-user-email",
        method: "POST",
        body: { ...credentials },
      }),
    }),
    verifyRecaptcha: builder.mutation({
      query: (credentials) => ({
        url: "/auth/verify-recaptcha",
        method: "POST",
        body: { ...credentials },
      }),
    }),
    acceptCookies: builder.mutation({
      query: (credentials) => ({
        url: "/auth/accept-cookies",
        method: "POST",
        body: { ...credentials },
        credentials: "include",
      }),
    }),
    declineCookies: builder.mutation({
      query: (credentials) => ({
        url: "/auth/decline-cookies",
        method: "POST",
        body: { ...credentials },
        credentials: "include",
      }),
    }),
    registerUser: builder.mutation({
      query: (credentials) => ({
        url: "/auth/register",
        method: "POST",
        body: { ...credentials },
      }),
    }),
    registerAdmin: builder.mutation({
      query: (credentials) => ({
        url: "/auth/register-admin",
        method: "POST",
        body: { ...credentials },
      }),
    }),
  }),
});

export const {
  useLoginMutation,
  useVerifyLoginMutation,
  useOrganizationLoginMutation,
  useLoginGoogleMutation,
  useVerifyOrganizationLoginMutation,
  useRegisterUserMutation,
  useActivateUserMutation,
  useAcceptCookiesMutation,
  useDeclineCookiesMutation,
  useVerifyRecaptchaMutation,
  useAddBulkUsersMutation,
  useRegisterAdminMutation,
} = authApiSlice;
