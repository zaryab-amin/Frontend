import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Dashboard from "../../pages/Client/Home/Analytics";
import CoursesPage from "../../pages/Courses/Dashboard";
import LoginPage from "../../pages/Auth/Login";
import RegisterPage from "../../pages/Auth/Register";
import VerifyLogin from "../../pages/Auth/VerifyLogin";
import AppLayout from "../Layout/AppLayout";
import { ProtectedRoute, NonProtectedRoute } from "./RouteGuard";
import NotFound from "../../pages/404/NotFound";
import CourseOverview from "../../pages/Courses/Course/CourseOverview";
import CourseView from "../../pages/Courses/Course/CourseView";
import CourseAnalytics from "../../pages/Client/Home/Course";
import QuizAnalytics from "../../pages/Client/Home/Quiz";
import CertifcateAnalytics from "../../pages/Client/Home/Certification";
import ContinueCourses from "../../pages/Courses/Course/ContinueCourses";
import QuizPage from "../../pages/Client/Quiz";
import ExamPage from "../../pages/Client/Exam";
import ExamResult from "../../pages/Client/ExamResult";
import CourseRequestForm from "../../pages/Client/RequestForCourse";
import Certificate from "../../pages/Client/Certificate/Certificate";
import CertificateDashboard from "../../pages/Client/Certificate";
import Settings from "../../pages/Client/Settings";
import AdminCoursePage from "../../pages/Admin/Courses";
import AdminDashboard from "../../pages/Admin/Home/Analytics";
import Users from "../../pages/Admin/Users";
import VerifyUserEmail from "../../pages/Auth/VerifyEmail";
import LoginWithGoogle from "../../pages/Auth/LoginWithGoogle";
import CourseSection from "../../pages/Admin/Courses/components/createCourseModal/CourseSection";
import PaymentSuccessPage from "../../pages/Client/Purchase/PaymentSuccess";
import CancelPayment from "../../pages/Client/Purchase/PaymentCancel";
import AdminQuizPage from "../../pages/Admin/Quizzes";
import QuizCreation from "../../pages/Admin/Quizzes/components/CreateQuizModal/QuizSection";
import AdminQuizAnalytics from "../../pages/Admin/Quizzes/QuizAnalytics";
import ViewQuiz from "../../pages/Admin/Quizzes/components/ViewQuiz";
import CourseExamPage from "../../pages/Courses/Course/CourseExam";
import VerifyInvitation from "../../pages/Auth/VerifyInvitation";
import MarketPlace from "../../pages/Client/MarketPlace";
import Organizations from "../../pages/Admin/Organizations";
import InvoicePage from "../../pages/Admin/Courses/components/InvoicePage";
import Orders from "../../pages/Client/Orders";
import ContactInformation from "../../pages/Client/CustomerSupport";
import CountdownPage from "../../pages/ComingSoon";
import SetPassword from "../../pages/Auth/SetPassword";
import Demos from "../../pages/Demo";

const CustomRoutes = () => {
  return (
    <Router>
      <Routes>
        <Route
          path="/"
          element={<NonProtectedRoute outlet={<LoginPage />} />}
          // element={<NonProtectedRoute outlet={<CountdownPage />} />}
        />
        <Route
          path="/:organizationId/login"
          element={<NonProtectedRoute outlet={<LoginPage />} />}
        />
        <Route path="/set-password" 
         element={<NonProtectedRoute outlet={<SetPassword />} />}
        />
        <Route
          path="/verify-email"
          element={<NonProtectedRoute outlet={<VerifyUserEmail />} />}
        />

        <Route
          path="/google"
          element={<NonProtectedRoute outlet={<LoginWithGoogle />} />}
        />

        <Route
          path="/register"
          element={<NonProtectedRoute outlet={<RegisterPage />} />}
        />
        <Route
          path="/:organizationId/register"
          element={<NonProtectedRoute outlet={<RegisterPage />} />}
        />
        <Route
          path="/unauthorized"
          element={<NonProtectedRoute outlet={<NotFound />} />}
        />
        <Route
          path="/verify-login"
          element={<NonProtectedRoute outlet={<VerifyLogin />} />}
        />
        <Route
          path="/invite/:inviteKey"
          element={<NonProtectedRoute outlet={<VerifyInvitation />} />}
        />
        <Route
          path="/quizzes/exam/:id"
          element={
            <ProtectedRoute
              allowedRoles={["user", "admin", "super-admin", "organization"]}
              outlet={<ExamPage />}
            />
          }
        />
        <Route
          path="/course/:courseId/module"
          element={
            <ProtectedRoute
              outlet={<CourseView />}
              allowedRoles={["user", "admin", "super-admin", "organization"]}
            />
          }
        />

        <Route
          path="/course/exam/:id"
          element={
            <ProtectedRoute
              allowedRoles={["user", "admin", "super-admin", "organization"]}
              outlet={<CourseExamPage />}
            />
          }
        />
        <Route
          path="/quiz-views/:id"
          element={
            <ProtectedRoute
              allowedRoles={["admin", "super-admin", "organization"]}
              outlet={<ViewQuiz />}
            />
          }
        />
        <Route
          path="/quizzes-creation/:id"
          element={
            <ProtectedRoute
              allowedRoles={["user", "admin", "super-admin", "organization"]}
              outlet={<QuizCreation />}
            />
          }
        />
        <Route
          path="/admin-quiz-analytics/:id"
          element={
            <ProtectedRoute
              allowedRoles={["admin", "super-admin", "organization"]}
              outlet={<AdminQuizAnalytics />}
            />
          }
        />
        <Route
          path="/exam-result/:id/:purchaseId"
          element={
            <ProtectedRoute
              allowedRoles={["user", "admin", "super-admin", "organization"]}
              outlet={<ExamResult />}
            />
          }
        />
        <Route
          path="/exam-result/:id"
          element={
            <ProtectedRoute
              allowedRoles={["user", "admin", "super-admin", "organization"]}
              outlet={<ExamResult />}
            />
          }
        />
        <Route element={<AppLayout />}>
          <Route
            path="/home"
            element={
              <ProtectedRoute
                allowedRoles={["user", "admin", "super-admin", "organization"]}
                outlet={<Dashboard />}
              />
            }
          />

          <Route
            path="/market-place"
            element={
              <ProtectedRoute
                allowedRoles={["user", "admin", "super-admin", "organization"]}
                outlet={<MarketPlace />}
              />
            }
          />

          <Route
            path="/course-analytics"
            element={
              <ProtectedRoute
                allowedRoles={["user", "admin", "super-admin", "organization"]}
                outlet={<CourseAnalytics />}
              />
            }
          />

          <Route
            path="/payment/cancel/:purchaseId"
            element={
              <ProtectedRoute
                allowedRoles={["user", "admin", "super-admin", "organization"]}
                outlet={<CancelPayment />}
              />
            }
          />

          <Route
            path="/payment/success/:purchaseId"
            element={
              <ProtectedRoute
                allowedRoles={["user", "admin", "super-admin", "organization"]}
                outlet={<PaymentSuccessPage />}
              />
            }
          />

          <Route
            path="/quiz-analytics"
            element={
              <ProtectedRoute
                allowedRoles={["user", "admin", "super-admin", "organization"]}
                outlet={<QuizAnalytics />}
              />
            }
          />

          <Route
            path="/certificate-analytics"
            element={
              <ProtectedRoute
                allowedRoles={["user", "admin", "super-admin", "organization"]}
                outlet={<CertifcateAnalytics />}
              />
            }
          />

          <Route
            path="/courses"
            element={
              <ProtectedRoute
                outlet={<CoursesPage />}
                allowedRoles={["user", "admin", "super-admin", "organization"]}
              />
            }
          />

          <Route
            path="/demo"
            element={
              <ProtectedRoute
                outlet={<Demos />}
                allowedRoles={["user", "admin", "super-admin", "organization"]}
              />
            }
          />
          {/* <Route
            path="/admin-home"
            element={
              <ProtectedRoute
                outlet={<AdminDashboard />}
                allowedRoles={["admin", "super-admin", "organization"]}
              />
            }
          /> */}

          {/* <Route
            path="/admin-orders"
            element={
              <ProtectedRoute
                allowedRoles={["admin", "super-admin", "organization"]}
                outlet={<Orders />}
              />
            }
          /> */}

          <Route
            path="/admin-users"
            element={
              <ProtectedRoute
                outlet={<Users />}
                allowedRoles={["admin", "super-admin", "organization"]}
              />
            }
          />
          <Route
            path="/course/:courseId/invoices"
            element={
              <ProtectedRoute
                allowedRoles={["admin", "super-admin", "organization"]}
                outlet={<InvoicePage />}
              />
            }
          />
          <Route
            path="/admin-organizations"
            element={
              <ProtectedRoute
                outlet={<Organizations />}
                allowedRoles={["super-admin", "admin"]}
              />
            }
          />
          <Route
            path="/quizzes"
            element={
              <ProtectedRoute
                outlet={<QuizPage />}
                allowedRoles={["user", "admin", "super-admin", "organization"]}
              />
            }
          />

          <Route
            path="/request-course"
            element={
              <ProtectedRoute
                allowedRoles={["user", "admin", "super-admin", "organization"]}
                outlet={<CourseRequestForm />}
              />
            }
          />

          <Route
            path="/settings"
            element={
              <ProtectedRoute
                allowedRoles={["user", "admin", "super-admin", "organization"]}
                outlet={<Settings />}
              />
            }
          />

          <Route
            path="/support"
            element={
              <ProtectedRoute
                allowedRoles={["user", "admin", "super-admin", "organization"]}
                outlet={<ContactInformation />}
              />
            }
          />

          <Route
            path="/certificates"
            element={
              <ProtectedRoute
                allowedRoles={["user", "admin", "super-admin", "organization"]}
                outlet={<CertificateDashboard />}
              />
            }
          />
          <Route
            path="/certificate/:certificateId"
            element={
              <ProtectedRoute
                allowedRoles={["user", "admin", "super-admin", "organization"]}
                outlet={<Certificate />}
              />
            }
          />
          <Route
            path="/course/:courseId/overview"
            element={
              <ProtectedRoute
                outlet={<CourseOverview />}
                allowedRoles={["user", "admin", "super-admin", "organization"]}
              />
            }
          />
          <Route
            path="/course/continue"
            element={
              <ProtectedRoute
                outlet={<ContinueCourses />}
                allowedRoles={["user", "admin", "super-admin", "organization"]}
              />
            }
          />
        </Route>
        <Route
          path="/course/:courseId/edit"
          element={
            <ProtectedRoute
              allowedRoles={["admin", "super-admin", "organization"]}
              outlet={<CourseSection />}
            />
          }
        />
      </Routes>
    </Router>
  );
};

export default CustomRoutes;
