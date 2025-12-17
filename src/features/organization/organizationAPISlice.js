import { apiSlice } from "../../config/apiSlice";

export const organizationApiSlice = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getAllOrganizations: builder.query({
      query: (options) => {
        return {
          url: "/organization/",
        };
      },
      keepUnusedDataFor: 5,
      cacheStrategy: "cache-first",
    }),
    listOrganizations: builder.query({
      query: (options) => {
        return {
          url: "/organization/list",
        };
      },
      keepUnusedDataFor: 5,
      cacheStrategy: "cache-first",
    }),
    getOrganizations: builder.query({
      query: (options) => {
        const { page, limit, search } = options;
        console.log("page: " + page);
        console.log("limit: " + limit);
        return {
          url: "/organization/all",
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
    registerOrganization: builder.mutation({
      query: (credentials) => ({
        url: "/organization/register-organization",
        method: "POST",
        body: { ...credentials },
      }),
    }),
    editOrganization: builder.mutation({
      query: (body) => ({
        url: "/organization/update-organization",
        method: "PUT",
        body: { ...body },
      }),
    }),
    deleteOrganization: builder.mutation({
      query: (id) => ({
        url: `/organization/delete-organization/${id}`,
        method: "DELETE",
      }),
    }),
    editOrganizationStatus: builder.mutation({
      query: (body) => ({
        url: "/organization/update-status",
        method: "PUT",
        body: { ...body },
      }),
    }),
    editOrganizationVerifyStatus: builder.mutation({
      query: (body) => ({
        url: "/organization/update-verify-status",
        method: "PUT",
        body: { ...body },
      }),
    }),
    activateOrganization: builder.mutation({
      query: (credentials) => ({
        url: "/organization/verify-org-email",
        method: "POST",
        body: { ...credentials },
      }),
    }),
    getUsersByOrganization: builder.query({
      query: (options) => {
        const { organizationId, page, limit } = options;
        console.log("organizationId------------------>", organizationId);
        return {
          url: "/organization/get-users-by-organization",
          params: {
            organizationId: organizationId,
            page,
            limit,
          },
        };
      },
      keepUnusedDataFor: 5,
      cacheStrategy: "cache-first",
    }),
  }),
});

export const {
  useGetAllOrganizationsQuery,
  useRegisterOrganizationMutation,
  useEditOrganizationMutation,
  useDeleteOrganizationMutation,
  useGetUsersByOrganizationQuery,
  useGetOrganizationsQuery,
  useEditOrganizationStatusMutation,
  useEditOrganizationVerifyStatusMutation,
  useActivateOrganizationMutation,
  useListOrganizationsQuery,
} = organizationApiSlice;
