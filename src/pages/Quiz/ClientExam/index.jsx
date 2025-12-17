import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useStartExamQuery } from "../../../features/exams/getExamApiSlice";
import { useSubmitExamMutation } from "../../../features/exams/submitExamApiSlice";
import QuestionSection from "./QuestionSection";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import html2canvas from "html2canvas";
import { usePostScreenShotMutation } from "../../../features/screenshot/postScreenshotApiSlice";
import { useSelector } from "react-redux";
import { selectCurrentUser } from "../../../features/auth/authSlice";
import { useMarkAsDoneMutation } from "../../../features/courses/markAsDoneApiSlice";

const Exam = () => {
  const { id, lectureIndex, purchaseCourse } = useParams();
  const [formBody, setFormBody] = useState({});
  const [questions, setQuestions] = useState([]);
  const [screenshots, setScreenshots] = useState([]);
  const [tabSwitch, setTabSwitch] = useState(0);
  const [timer, setTimer] = useState(60000);
  const [startTime, setStartTime] = useState(null);
  const [descriptiveAnswers, setDescriptiveAnswers] = useState({});

  const user = useSelector(selectCurrentUser);

  let attemptError = null;

  const [submitExam, { isLoading: isExamLoading }] = useSubmitExamMutation();
  const [postScreenShot, { isLoading: isScreenShotLoading }] =
    usePostScreenShotMutation();
  const [markAsDone, { isLoading: isDoneLoading }] = useMarkAsDoneMutation();

  const { data, isLoading, isSuccess, isError, error } = useStartExamQuery(id);

  const navigate = useNavigate();

  useEffect(() => {
    const handleVisibilityChange = () => {
      if (document.hidden) {
        toast.error("You switched tabs or minimized the window");
        setTabSwitch((prev) => prev + 1);
      } else {
        console.log(
          "User has switched back to the tab or maximized the window"
        );
      }
    };

    document.addEventListener("visibilitychange", handleVisibilityChange);

    return () => {
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, []);

  useEffect(() => {
    if (questions) {
      const interval = setInterval(() => {
        html2canvas(document.body).then((canvas) => {
          const newScreenshot = canvas.toDataURL();
          setScreenshots((screenshots) => [...screenshots, newScreenshot]);
        });
      }, timer);

      return () => {
        clearInterval(interval);
      };
    }
  }, [questions, timer]);

  useEffect(() => {
    setStartTime(Date.now());
  }, []);

  const endQuiz = async () => {
    const body = {
      feedback: "tab switched multiple times",
      quizId: id,
    };
    const examData = await submitExam(body).unwrap();
    toast.success(examData.message);
    const resultId = examData.result.report;
    const screenData = {
      userId: user.id,
      quizId: data.data._id,
      reportId: resultId,
      screenshots: screenshots,
    };
    const screenshotData = await postScreenShot(screenData).unwrap();
    navigate(`/result/${resultId}`);
  };

  if (tabSwitch >= 2) {
    endQuiz();
    setTabSwitch(0);
  }

  useEffect(() => {
    if (data) {
      setQuestions(data.data.questions);
      setTimer(data.data.screenshotTime);
    }
  }, [data]);

  if (error) {
    attemptError = error.data.message;
  }

  const handleAnswerSelect = (questionId, answerId) => {
    setFormBody((prevState) => ({
      ...prevState,
      [questionId]: answerId - 1,
    }));
  };

  const handleDescriptiveAnswerSelect = (questionId, answerId) => {
    setDescriptiveAnswers((prevState) => ({
      ...prevState,
      [questionId]: answerId,
    }));
  };

  useEffect(() => {
    console.log("formBody-------->", formBody);
  }, [formBody]);

  const handleSubmit = async () => {
    try {
      const unansweredQuestions = questions.filter((question) => {
        if (question.questionType === "descriptiveQuestion") {
          return !descriptiveAnswers.hasOwnProperty(question.question_number);
        } else {
          return !formBody.hasOwnProperty(question.question_number);
        }
      });

      if (unansweredQuestions.length > 0) {
        toast.error("Please answer all questions before submitting!");
        return;
      }
      if (
        Object.keys(formBody).length === 0 &&
        Object.keys(descriptiveAnswers).length === 0
      ) {
        toast.error("Kindly attempt at least one question!");
        return false;
      }

      const body = {
        quizId: id,
        attempted_questions: formBody,
        descriptiveAnswers: descriptiveAnswers,
        quizStarted: startTime,
        quizEnded: Date.now(),
      };

      const examData = await submitExam(body).unwrap();
      toast.success(examData.message);
      const purchaseCoursebody = {
        id: purchaseCourse,
        courseId: id,
        lectureIndex: lectureIndex,
      };
      const percentage =
        (examData.result.score / examData.result.totalScore) * 100;
      if (purchaseCoursebody.lectureIndex !== undefined && percentage >= 70) {
        await markAsDone(purchaseCoursebody).unwrap();
      }
      const resultId = examData.result.report;
      const screenData = {
        userId: user.id,
        quizId: data.data._id,
        reportId: resultId,
        screenshots: screenshots,
      };
      await postScreenShot(screenData).unwrap();
      navigate(`/result/${resultId}`);
    } catch (error) {
      toast.error(error.data.message);
    }
  };

  return (
    <div className="w-full h-full bg-inputBg py-[2%]">
      {attemptError === null ? (
        <>
          <div className="w-full flex flex-col items-center my-[2%] ">
            {questions.map((question) => (
              <QuestionSection
                key={question.question_number}
                question={question}
                onAnswerSelect={handleAnswerSelect}
                onDescriptiveAnswer={handleDescriptiveAnswerSelect}
              />
            ))}
          </div>
          <div className="flex flex-row w-[85%] justify-end">
            <button
              className="border-[2px] py-3 px-2 border-violet bg-violet text-white rounded-md w-[10%] cursor-pointer mx-[2%] transition-all duration-300 hover:bg-purple-600 hover:border-purple-600 hover:text-gray-100 transform hover:scale-105 flex items-center justify-center"
              disabled={isScreenShotLoading || isExamLoading || isDoneLoading}
              onClick={handleSubmit}
            >
              {isScreenShotLoading || isExamLoading || isDoneLoading ? (
                <svg
                  className="animate-spin h-5 w-5 mr-3 text-gray-500"
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                >
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                    fill="none"
                  />
                  <circle
                    className="animate-spin spinner"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                    fill="none"
                  />
                </svg>
              ) : (
                <p className="text-[15px] font-medium">Submit</p>
              )}
            </button>
          </div>
          <ToastContainer
            position="bottom-center"
            autoClose={5000}
            hideProgressBar={false}
            newestOnTop={false}
            closeOnClick
            rtl={false}
            pauseOnFocusLoss
            draggable
            pauseOnHover
            theme="dark"
          />
        </>
      ) : (
        <div className="w-full flex flex-col items-center py-[15%] my-[2%] h-[80vh] ">
          <p className="font-bold text-heading text-[30px]">{attemptError}</p>
        </div>
      )}
    </div>
  );
};

export default Exam;
