import axios from "axios";
import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { API_URL } from "../../../config/api";

const Overview = () => {
  const [quiz, setQuiz] = useState();
  const [shareLink, setShareLink] = useState();
  const [share, setShare] = useState(false);
  const { quizId } = useParams();
  console.log(quizId);
  const token = localStorage.getItem("token");

  useEffect(() => {
    const getQuiz = async () => {
      if (token !== undefined) {
        await axios
          .get(`${API_URL.quiz}/${quizId}`, {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          })
          .then((response) => {
            setQuiz(response.data.data);
          })
          .catch((error) => {
            console.log(error);
          });
      }
    };
    getQuiz();
  }, [token]);

  const handlePublish = async () => {
    const res = await axios
      .patch(
        `${API_URL.quiz}/publish/`,
        {
          quizId,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      )
      .then((response) => {
        console.log(response.data);
      })
      .catch((error) => {
        console.log(error);
      });
  };

  const handleShareExam = () => {
    setShareLink(`${import.meta.env.VITE_CLIENT_URL}/start-quiz/${quizId}`);
    setShare(true);
  };

  return (
    <div className="w-full overflow-hidden ">
      {quiz !== undefined ? (
        <div>
          <div className="flex md:flex-row flex-col justify-between  pl-[4%] pr-[10%] py-[5%] w-full">
            <h2 className="text-black text-[25px] font-bold leading-7 tracking-wider">
              <p>{quiz.name}</p>
              <p>Number of Questions: {quiz.questions.length}</p>
              <p>Published: {quiz.isPublished ? "Yes" : "no"}</p>
            </h2>
            <div className="w-[30%]">
              <button
                className=" bg-blue-500 rounded-lg w-[30%] py-[1%] mx-[5%]"
                onClick={handlePublish}
              >
                Publish Quiz
              </button>
              {quiz.isPublished ? (
                <button
                  className=" bg-red-500 rounded-lg w-[30%] py-[1%] mx-[5%]"
                  onClick={handleShareExam}
                >
                  Share the Exam
                </button>
              ) : null}
            </div>
          </div>
          <div>
            {setShare ? (
              <div className="pl-[4%] pr-[10%] py-[5%]">
                <p>Go to the following link to start exam: </p>
                <a href={shareLink} onClick={() => setShare(false)}>
                  {shareLink}
                </a>
              </div>
            ) : null}
          </div>
        </div>
      ) : (
        <p>Loading...</p>
      )}
    </div>
  );
};

export default Overview;
