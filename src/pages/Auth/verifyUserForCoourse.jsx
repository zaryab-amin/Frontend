import React, { useEffect, useState } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import { useVerifyLoginMutation } from "../../features/auth/authApiSlice";
import { logOut, setCredentials } from "../../features/auth/authSlice";
import { useDispatch } from "react-redux";
import Spinner from "../../components/Others/Spinner";

const VerifyUserForCourse = () => {
  const location = useLocation();
  const [user, setUser] = useState(null);
  const { courseId } = useParams();
  const queryParams = new URLSearchParams(location.search);
  const auth = queryParams.get("auth");
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [verifyLogin, { isLoading }] = useVerifyLoginMutation();

  const verifyUserLogin = async (auth) => {
    const body = {
      token: auth,
    };

    console.log(auth);
    try {
      const response = await verifyLogin(body);

      const userData = response.data;
      console.log(userData);
      setUser(userData.user);
      localStorage.setItem("user", JSON.stringify(userData));
      localStorage.setItem("sideBarIndex", JSON.stringify(0));

      dispatch(setCredentials(userData));
      console.log("user: " + userData);
      if (userData.user) {
        navigate(`/training/overview/${courseId}`, { replace: true });
      }
    } catch (error) {
      console.log("Verification failed:", error.message);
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
  }, [auth]);

  useEffect(() => {
    console.log(courseId);
  }, [courseId]);

  // useEffect(() => {
  //   localStorage.clear();
  // }, []);

  return <>{user === null ? <Spinner /> : <p>verified</p>}</>;
};

export default VerifyUserForCourse;
