import { useEffect, useState, useCallback, useRef } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useAcademyStore } from "../../store/useStore";
import { API_URL } from "../../config";
import { LoadingOverlay } from "@mantine/core";
import { createTokenCookies } from "../../utils/tokenUtils";
import { setAuthorizationHeader } from "../../config/interceptor";
import { api } from "../../config/api";

const VerifyLogin = () => {
  const location = useLocation();
  const [loading, setLoading] = useState(true);
  const verifyLoginRef = useRef(false);
  const queryParams = new URLSearchParams(location.search);
  const auth = queryParams.get("auth");
  const navigate = useNavigate();
  const { setAuthenticated, setUser, setToken, setTrialInfo } =
    useAcademyStore();

  const verifyUserLogin = useCallback(
    async (authToken) => {
      if (verifyLoginRef.current) return;
      try {
        const response = await api.post(`${API_URL}/auth/verify-login`, {
          token: authToken,
        });

        console.log("response --------------------->", response.data);
        const token = response.data.token.accessToken;
        const userData = response.data.user;
        const trialInfo = response.data.trialInfo;
        const trialExpired = response.data.trialExpired;

        localStorage.setItem("token", token);
        localStorage.setItem("role", userData.role);
        createTokenCookies(token);
        setAuthorizationHeader(api.defaults, token);

        // Store all user data first
        setUser(userData, userData.role);
        setToken(token);
        setAuthenticated(true);
        setTrialInfo(trialInfo, trialExpired);

        // Determine where to redirect based on trial status
        let redirectPath;

        // Convert values to boolean if they're not already
        const isExpired = trialExpired === true || trialExpired === "true";
        const isRestricted =
          trialInfo?.isRestricted === true ||
          trialInfo?.isRestricted === "true";

        console.log("Is trial expired?", isExpired);
        console.log("Is account restricted?", isRestricted);

        if (isExpired && isRestricted) {
          redirectPath = "/settings";
          console.log("Redirecting to upgrade page");
        } else {
          redirectPath = userData.role === "user" ? "/home" : "/home";
          console.log("Redirecting to standard page:", redirectPath);
        }

        setLoading(false);

        // Small timeout to ensure state is updated before navigation
        setTimeout(() => {
          navigate(redirectPath, { replace: true });
        }, 100);
      } catch (error) {
        console.error("Verification failed:", error);
        const errorMessage =
          error.response?.data?.message || "Verification failed";
        // Redirect to login with error message
        const encodedError = encodeURIComponent(errorMessage);
        navigate(`/?message=${encodedError}`, { replace: true });
      }
    },
    [navigate, setUser, setToken, setAuthenticated, setTrialInfo]
  );

  useEffect(() => {
    if (auth && !verifyLoginRef.current) {
      verifyUserLogin(auth);
      verifyLoginRef.current = true;
    }
    if (!auth) {
      navigate("/?message=No authentication token found", { replace: true });
    }
  }, [auth, verifyUserLogin, navigate]);

  if (loading) {
    return (
      <div
        style={{
          height: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "#FFFFFF",
          backgroundColor: "#121416",
        }}
      >
        <LoadingOverlay
          visible={true}
          zIndex={1000}
          overlayProps={{ radius: "sm", blur: 2 }}
          loaderProps={{ color: "#427A8A", type: "bars" }}
        />
      </div>
    );
  }

  return null;
};

export default VerifyLogin;
