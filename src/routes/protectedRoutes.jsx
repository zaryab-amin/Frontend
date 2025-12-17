import React from "react";
import { selectCurrentUser } from "../features/auth/authSlice";
import { useSelector } from "react-redux";
import { Navigate, Route } from "react-router-dom";
import RequireAuth from "../features/auth/RequireAuth";
import Home from "../pages/Home";
import CreateQuiz from "../pages/Quiz/CreateQuiz";
import EditQuiz from "../pages/Quiz/EditQuiz";
import EditTemplate from "../pages/Template/EditTemplate";
import ClientHome from "../pages/Client/Home";
import Overview from "../pages/Quiz/Overview";
import Result from "../pages/Result";
import Exam from "../pages/Quiz/ClientExam";

const PrivateRoutes = ({ element, ...rest }) => {
  const user = useSelector(selectCurrentUser);

  return (
    <Route
      {...rest}
      element={user !== null ? element : <Navigate to="/login" />}
    />
  );
};

const ProtectedRoutes = ({ user, setQuizName, quizName }) => {
  return (
    <>
      {user !== null && (
        <PrivateRoutes
          path="/"
          element={
            <RequireAuth
              user={user}
              setQuizName={setQuizName}
              quizName={quizName}
            />
          }
        >
          {user.role === "admin" ? (
            <>
              <Route
                path="/home"
                element={<Home setQuizName={setQuizName} quizName={quizName} />}
              />
              <Route
                path="/create-quiz"
                element={
                  <CreateQuiz quizName={quizName} setQuizName={setQuizName} />
                }
              />
              <Route
                path="/edit-quiz/:quizId"
                element={
                  <EditQuiz quizName={quizName} setQuizName={setQuizName} />
                }
              />
              <Route
                path="/edit-template/:templateId"
                element={<EditTemplate />}
              />
            </>
          ) : (
            <>
              <Route path="/home" element={<ClientHome />} />

              <Route path="/overview/:quizId" element={<Overview />} />
              <Route path="/exam/:id" element={<Exam />} />
              <Route path="/result/:id" element={<Result />} />
            </>
          )}
        </PrivateRoutes>
      )}
    </>
  );
};

export default ProtectedRoutes;
