import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import {
  useVerifyLoginMutation,
  useVerifyOrganizationLoginMutation,
} from "../../features/auth/authApiSlice";
import { logOut, setCredentials } from "../../features/auth/authSlice";
import { useDispatch } from "react-redux";
import Spinner from "../../components/Others/Spinner";

const VerifyOrgnizationLogin = () => {
  const location = useLocation();
  const [user, setUser] = useState(null);
  const queryParams = new URLSearchParams(location.search);
  const auth = queryParams.get("auth");
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [verifyOrganizationLogin, { isLoading }] =
    useVerifyOrganizationLoginMutation();

  const verifyUserLogin = async (auth) => {
    const body = {
      token: auth,
    };

    try {
      const response = await verifyOrganizationLogin(body);

      const userData = response.data;
      console.log(userData);
      setUser(userData.user);
      localStorage.setItem("user", JSON.stringify(userData));

      if (userData.user.role === "organization") {
        dispatch(setCredentials(userData));
        navigate("/home", { replace: true });
      }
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
      verifyUserLogin(auth);
    }
  }, []);

  return <>{user === null ? <Spinner /> : <p>verified</p>}</>;
};

export default VerifyOrgnizationLogin;
