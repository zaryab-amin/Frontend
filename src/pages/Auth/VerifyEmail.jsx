import { useCallback, useEffect, useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import ActivationEmail from "./ActivationEmail";
import { LoadingOverlay } from "@mantine/core";
import { useAcademyStore } from "../../store/useStore";
import { API_URL } from "../../config";
import { api } from "../../config/api";
import { createTokenCookies, setCookies } from "../../utils/tokenUtils";
import { setAuthorizationHeader } from "../../config/interceptor";

const VerifyUserEmail = () => {
  const location = useLocation();
  const [loading, setLoading] = useState(true);
  const verifyLoginRef = useRef(false);
  const queryParams = new URLSearchParams(location.search);
  const auth = queryParams.get("auth");
  const navigate = useNavigate();
  const { setAuthenticated, setUser, setToken } = useAcademyStore();

  const clearAuthData = () => {
    localStorage.clear();
    document.cookie = "token=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
    setAuthenticated(false);
    setUser(null);
    setToken(null);
    setLoading(false);
  };

  const verifyUserEmail = useCallback(
    async (authToken) => {
      if (verifyLoginRef.current) return;
      try {
        const response = await api.post(`${API_URL}/auth/verify-user-email`, {
          token: authToken,
        });

        const token = response.data.token.accessToken;
        const userData = response.data.user;

        localStorage.setItem("token", token);
        localStorage.setItem("role", userData.role);
        createTokenCookies(token);
        setAuthorizationHeader(api.defaults, token);
        setCookies("token", token, 8);

        setUser(userData, userData.role);
        setToken(token);
        setAuthenticated(true);

        setLoading(false);
        // navigate("/admin-home", { replace: true });
        console.log(userData);
      } catch (error) {
        console.error("Verification failed:", error);
        clearAuthData();
        navigate("/", { replace: true });
      }
    },
    [navigate, setUser, setToken, setAuthenticated]
  );

  useEffect(() => {
    if (auth && !verifyLoginRef.current) {
      verifyUserEmail(auth);
      verifyLoginRef.current = true;
    }
    if (!auth) {
      setLoading(false); // If no auth token found, stop loading
      navigate("/", { replace: true });
    }
  }, []);

  return (
    <>
      {loading ? (
        <LoadingOverlay
          visible={true}
          zIndex={1000}
          overlayProps={{ radius: "sm", blur: 2 }}
          loaderProps={{ color: "#427A8A", type: "bars" }}
        />
      ) : (
        <ActivationEmail />
      )}
    </>
  );
};

export default VerifyUserEmail;
