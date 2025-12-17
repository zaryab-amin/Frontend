import { Center, Loader } from "@mantine/core"
import { useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { api } from "../../config/api";
import { API_URL } from "../../config";
import { useAcademyStore } from "../../store/useStore";
import { createTokenCookies } from "../../utils/tokenUtils";
import { setAuthorizationHeader } from "../../config/interceptor";

const VerifyInvitation = () => {

  const { inviteKey } = useParams();
  const navigate = useNavigate();

  const { setAuthenticated, setUser, setToken } = useAcademyStore();

  const setCookie = (name, value, hours) => {
    const expires = new Date(Date.now() + hours * 60 * 60 * 1000).toUTCString();
    document.cookie = `${name}=${value}; expires=${expires}; path=/`;
  };


  useEffect(() => {
    verifyUserInvitation(inviteKey)
  }, [inviteKey])

  const verifyUserInvitation = async (inviteKey) => {
    try {
      const response = await api.put(`${API_URL}/users/invite/accept/${inviteKey}`);

      const token = response?.data?.token?.accessToken;
      const userData = response?.data?.user;

      localStorage.setItem("token", token);
      localStorage.setItem("role", userData.role);
      createTokenCookies(token);
      setAuthorizationHeader(api.defaults, token);
      setCookie("token", token, 8);

      setUser(userData, userData.role);
      setToken(token);
      setAuthenticated(true);

    } catch (error) {
      console.error("Verification failed:", error);
      navigate("/", { replace: true });
    }
  }

  return (
    <Center style={{ height: "100%" }}>
      <Loader />
    </Center>
  )
}

export default VerifyInvitation;
