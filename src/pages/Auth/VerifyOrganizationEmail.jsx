import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { logOut, setCredentials } from "../../features/auth/authSlice";
import { useDispatch } from "react-redux";
import Spinner from "../../components/Others/Spinner";
import { useActivateOrganizationMutation } from "../../features/organization/organizationAPISlice";

const VerifyOrganizationEmail = () => {
  const location = useLocation();
  const [organization, setOrganization] = useState(null);
  const queryParams = new URLSearchParams(location.search);
  const auth = queryParams.get("auth");
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [activateOrganization, { isLoading }] =
    useActivateOrganizationMutation();

  const verifyOrgEmail = async (auth) => {
    const body = {
      token: auth,
    };

    localStorage.clear();

    try {
      const response = await activateOrganization(body);

      const orgData = response.data;
      console.log(orgData);
      setOrganization(orgData);
      localStorage.clear();
      dispatch(logOut());
      navigate("/", { replace: true });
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
      verifyOrgEmail(auth);
    }
  }, [auth]);

  return <>{organization === null ? <Spinner /> : <p>verified</p>}</>;
};

export default VerifyOrganizationEmail;
