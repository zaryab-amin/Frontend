import React from "react";
import { Navigate, Route } from "react-router-dom";
import Signup from "../pages/Auth/Signup";
import Login from "../pages/Auth/Login";
import LoginExam from "../pages/Auth/LoginExam";

const PublicRoutes = ({ user }) => {
  return (
    <React.Fragment>
      {user === null && (
        <React.Fragment>
          <Route index element={<Signup />} />
          <Route path="/login" element={<Login />} />
          <Route path="/login/:id" element={<LoginExam />} />
        </React.Fragment>
      )}
      {user !== null && <Navigate to="/home" />}
    </React.Fragment>
  );
};

export default PublicRoutes;
