import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import {
  useActivateUserMutation,
  useVerifyLoginMutation,
} from "../../features/auth/authApiSlice";
import { logOut, setCredentials } from "../../features/auth/authSlice";
import { useDispatch } from "react-redux";
import Spinner from "../../components/Others/Spinner";
import ActivationEmail from "./ActivationEmail";

const VerifyUserEmail = () => {
  const location = useLocation();
  const [user, setUser] = useState(null);
  const queryParams = new URLSearchParams(location.search);
  const auth = queryParams.get("auth");
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [activateUser, { isLoading }] = useActivateUserMutation();

  const verifyUserEmail = async (auth) => {
    const body = {
      token: auth,
    };

    localStorage.clear();

    try {
      const response = await activateUser(body);

      const userData = response.data;
      console.log(userData);
      setUser(userData.user);
      localStorage.clear();
    } catch (error) {
      console.error("Verification failed:", error);
      localStorage.clear();
      dispatch(logOut());
      navigate("/", { replace: true });
    }
  };

  useEffect(() => {
    if (auth) {
      // navigate("/", { replace: true });
      verifyUserEmail(auth);
    }
  }, [auth]);

  return <>{user === null ? <Spinner /> : <ActivationEmail />}</>;
};

export default VerifyUserEmail;
