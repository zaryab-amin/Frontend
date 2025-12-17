import create from "zustand";
import { createTokenCookies } from "../utils/tokenUtils";
import { setAuthorizationHeader } from "../config/interceptor";
import { api } from "../config/api";

const getTokenFromStorage = () => localStorage.getItem("token") || "";
const getUserRoleFromStorage = () => localStorage.getItem("role") || "";

export const useAcademyStore = create((set) => ({
  // Initial state
  user: {},
  role: getUserRoleFromStorage(),
  token: getTokenFromStorage(),
  isAuthenticated: !!getTokenFromStorage(),
  notificationsCount: 0,
  trialInfo: {
    planType: "",
    isRestricted: false,
    freeTrialEndDate: null,
    daysRemaining: 0,
  },
  trialExpired: false,

  // Set user and role
  setUser: (user, role) => {
    localStorage.setItem("role", role); // Save role to localStorage
    set({ user, role });
  },

  setNotificationsCount: (notificationsCount) => {
    set({ notificationsCount });
  },

  // Set authentication state and token
  setAuthenticated: (isAuthenticated) => set({ isAuthenticated }),

  // Set token, user, and authentication status
  setToken: (token) => {
    localStorage.setItem("token", token);
    createTokenCookies(token);
    setAuthorizationHeader(api.defaults, token);
    set({
      token,
      isAuthenticated: !!token, // Automatically set auth state based on token
    });
  },

  // Set trial information
  setTrialInfo: (trialInfo, trialExpired) => {
    set({ trialInfo, trialExpired });
  },

  clearAuth: () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    set({
      token: "",
      isAuthenticated: false,
      user: {},
      role: "",
      trialInfo: {
        planType: "",
        isRestricted: false,
        freeTrialEndDate: null,
        daysRemaining: 0,
      },
      trialExpired: false,
    });
  },

  // Set or update role
  setRole: (role) => {
    localStorage.setItem("role", role);
    set({ role });
  },

  updateOrganizationLogo: (logoUrl) =>
    set((state) => ({
      user: {
        ...state.user,
        organization: {
          ...state.user.organization,
          organizationLogo: logoUrl,
        },
      },
    })),

  updateOrganizationSubscription: (status) =>
    set((state) => ({
      user: {
        ...state.user,
        organization: {
          ...state.user.organization,
          subscriptionStatus: status,
        },
      },
    })),

  // Clear role
  clearRole: () => {
    localStorage.removeItem("role");
    set({ role: "" });
  },
}));
