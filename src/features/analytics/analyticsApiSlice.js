import { apiSlice } from "../../config/apiSlice";

export const analyticsApiSlice = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    analyticsForOrganization: builder.query({
      query: (id) => `/analytics/organization/${id}`,
      keepUnusedDataFor: 5,
      cacheStrategy: "cache-first",
    }),
    revenueForOrganization: builder.query({
      query: (id) => `/analytics/revenue/organization/${id}`,
      keepUnusedDataFor: 5,
      cacheStrategy: "cache-first",
    }),
    analytics: builder.query({
      query: () => "/analytics/",
      keepUnusedDataFor: 5,
      cacheStrategy: "cache-first",
    }),
    revenue: builder.query({
      query: () => "/analytics/revenue",
      keepUnusedDataFor: 5,
      cacheStrategy: "cache-first",
    }),
    getQuizStats: builder.query({
      query: (id) => `/analytics/get-quiz-stats/${id}`,
      keepUnusedDataFor: 5,
      cacheStrategy: "cache-first",
    }),
    getQuizPassFail: builder.query({
      query: (id) => `/analytics/get-quiz-pie-chart/${id}`,
      keepUnusedDataFor: 5,
      cacheStrategy: "cache-first",
    }),
    getQuizPAttempts: builder.query({
      query: (id) => `/analytics/get-quiz-attempts/${id}`,
      keepUnusedDataFor: 5,
      cacheStrategy: "cache-first",
    }),
    getQuizCohortStats: builder.query({
      query: (id) => `/analytics/get-quiz-cohort-stats/${id}`,
      keepUnusedDataFor: 5,
      cacheStrategy: "cache-first",
    }),
    getQuizReports: builder.query({
      query: (id) => `/analytics/get-quiz-reports/${id}`,
      keepUnusedDataFor: 5,
      cacheStrategy: "cache-first",
    }),
    getQuizInvitesReports: builder.query({
      query: (options) => {
        const { page, limit, quizId } = options;
        console.log("page: " + page);
        console.log("limit: " + limit);
        return {
          url: `/invites/${quizId}`,
          params: {
            page: page,
            limit: limit,
          },
        };
      },
      keepUnusedDataFor: 5,
      cacheStrategy: "cache-first",
    }),
    getCourseStats: builder.query({
      query: (id) => `/analytics/get-course-stats/${id}`,
      keepUnusedDataFor: 5,
      cacheStrategy: "cache-first",
    }),
    getCourseStatus: builder.query({
      query: (id) => `/analytics/get-course-status/${id}`,
      keepUnusedDataFor: 5,
      cacheStrategy: "cache-first",
    }),
    getCourseRange: builder.query({
      query: (id) => `/analytics/get-user-course-range/${id}`,
      keepUnusedDataFor: 5,
      cacheStrategy: "cache-first",
    }),
    getCourseReports: builder.query({
      query: (id) => `/analytics/get-user-course-purchased/${id}`,
      keepUnusedDataFor: 5,
      cacheStrategy: "cache-first",
    }),
    getUsers: builder.query({
      query: (options) => {
        const { page, limit } = options;
        return {
          url: "/analytics/get-users",
          params: {
            page: page,
            limit: limit,
          },
        };
      },
      keepUnusedDataFor: 5,
      cacheStrategy: "cache-first",
    }),
    getUsersByOrganization: builder.query({
      query: (options) => {
        const { page, limit, organizationId } = options;
        return {
          url: `/analytics/get-users/organization/${organizationId}`,
          params: {
            page: page,
            limit: limit,
          },
        };
      },
      keepUnusedDataFor: 5,
      cacheStrategy: "cache-first",
    }),
  }),
});

export const {
  useAnalyticsQuery,
  useGetUsersQuery,
  useRevenueQuery,
  useAnalyticsForOrganizationQuery,
  useRevenueForOrganizationQuery,
  useGetUsersByOrganizationQuery,
  useGetQuizStatsQuery,
  useGetQuizPassFailQuery,
  useGetQuizPAttemptsQuery,
  useGetQuizCohortStatsQuery,
  useGetQuizReportsQuery,
  useGetCourseStatsQuery,
  useGetCourseStatusQuery,
  useGetCourseRangeQuery,
  useGetCourseReportsQuery,
  useGetQuizInvitesReportsQuery,
} = analyticsApiSlice;
