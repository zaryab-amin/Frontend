import { useLocation, Navigate, Outlet, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { logOut, selectCurrenToken } from "./authSlice";
import { useEffect } from "react";

const RequireAuth = () => {
  const token = useSelector(selectCurrenToken);
  const location = useLocation();

  useEffect(() => {
    console.log("token---------------------------->", token);
  }, [token]);

  return token ? (
    <Outlet />
  ) : (
    <Navigate to="/" state={{ from: location }} replace />
  );
};

export default RequireAuth;
