import { useEffect } from "react";
import { Navigate, useLocation } from "react-router-dom";
import { Center, Loader } from "@mantine/core";
import { useAcademyStore } from "../../store/useStore";
import { api } from "../../config/api";
import { API_URL } from "../../config";

export const ProtectedRoute = ({ outlet, allowedRoles }) => {
  const location = useLocation();
  const {
    isAuthenticated,
    role,
    user,
    clearAuth,
    setUser,
    setAuthenticated,
    setToken,
    setNotificationsCount,
    trialInfo,
    trialExpired,
    setTrialInfo,
  } = useAcademyStore();

  useEffect(() => {
    api
      .get(`${API_URL}/users/profile`)
      .then((data) => {
        const userData = data?.data;
        setUser(userData, userData.role);
        setNotificationsCount(userData?.notifications);

        // Also update trial info if it's in the response
        if (data?.data?.trialInfo && data?.data?.trialExpired !== undefined) {
          setTrialInfo(data.data.trialInfo, data.data.trialExpired);
        }

        const token = localStorage.getItem("token");
        setToken(token);
        setAuthenticated(true);
      })
      .catch(() => {
        setAuthenticated(false);
        clearAuth();
      });
  }, []);

  useEffect(() => {
    if (allowedRoles && !allowedRoles.includes(role)) {
      clearAuth();
    }
  }, [role, allowedRoles, clearAuth]);

  // Check if user is trying to access a restricted page with an expired trial
  const currentPath = location.pathname;

  // Define allowed paths for trial-expired users
  const trialExpiredAllowedPaths = ["/settings", "/upgrade", "/billing"];

  // Convert values to boolean if they're not already
  const isExpired = trialExpired === true || trialExpired === "true";
  const isRestricted =
    trialInfo?.isRestricted === true || trialInfo?.isRestricted === "true";

  const isTrialRestrictedUser = isExpired && isRestricted;
  const isAllowedPathForRestrictedUser = trialExpiredAllowedPaths.some(
    (path) => currentPath === path || currentPath.startsWith(path + "/")
  );

  if (!user) {
    return (
      <Center style={{ height: "100vh" }}>
        <Loader />
      </Center>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to={`/?url=${window.location.href}`} />;
  }

  if (allowedRoles && !allowedRoles.includes(role)) {
    return <Navigate to="/" />;
  }

  // Redirect trial-expired restricted users to settings if they try to access other pages
  if (isTrialRestrictedUser && !isAllowedPathForRestrictedUser) {
    console.log(
      "Trial expired user trying to access restricted page. Redirecting to settings."
    );
    return <Navigate to="/settings" replace />;
  }

  return outlet;
};

export const NonProtectedRoute = ({ outlet }) => {
  const { isAuthenticated, role, trialInfo, trialExpired } = useAcademyStore();

  // Convert values to boolean if they're not already
  const isExpired = trialExpired === true || trialExpired === "true";
  const isRestricted =
    trialInfo?.isRestricted === true || trialInfo?.isRestricted === "true";

  if (isAuthenticated) {
    if (isExpired && isRestricted) {
      // If trial expired and restricted, direct to settings
      return <Navigate to="/settings" />;
    } else if (
      role === "admin" ||
      role === "super-admin" ||
      role === "organization"
    ) {
      return <Navigate to="/home" />;
    } else {
      return <Navigate to="/home" />;
    }
  }

  return outlet;
};
