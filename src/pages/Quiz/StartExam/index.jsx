import axios from "axios";
import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { API_URL } from "../../../config/api";
import Question from "./Question";

const StartExam = () => {
  const [quiz, setQuiz] = useState();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [formBody, setFormBody] = useState({});

  const [result, setResult] = useState();

  const { quizId } = useParams();

  const navigate = useNavigate();
  const token = localStorage.getItem("token");
  const user = localStorage.getItem("userName");

  useEffect(() => {
    const getQuiz = async () => {
      if (token !== undefined) {
        await axios
          .get(`${API_URL.exam}/${quizId}`, {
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

  const handleChange = (event) => {
    const name = event.target.name;
    const value = event.target.value;
    setFormBody((values) => ({ ...values, [name]: parseInt(value) }));
  };

  const handleSubmit = async () => {
    console.log("form body ------->", formBody);
    const body = {
      quizId: quizId,
      attempted_questions: formBody,
    };
    const res = await axios
      .post(`${API_URL.exam}/`, body, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })
      .then(function (response) {
        if (response.data) {
          alert(response.data);
          setResult(response.data.result);
        }
      })
      .catch(function (error) {
        console.log(error);
        alert(error.response.data.message);
      });
  };

  const nextQuestion = () => {
    setCurrentIndex(currentIndex + 1);
  };
  return (
    <div className="w-full overflow-hidden ">
      <div className="flex md:flex-row flex-col justify-between  pl-[4%] pr-[10%] py-[5%] w-full">
        Start Exam
      </div>
      <div className=" pl-[4%] pr-[10%] py-[5%] ">
        {quiz !== undefined ? (
          <div>
            <Question
              questionNumber={quiz.questions[currentIndex].question_number}
              question={quiz.questions[currentIndex].question}
              options={quiz.questions[currentIndex].options}
              handleChange={handleChange}
            />
            <div>
              {currentIndex !== quiz.questions.length - 1 ? (
                <button
                  className="bg-black py-[0.2%] text-white w-[10%] my-[4%]"
                  onClick={nextQuestion}
                >
                  next
                </button>
              ) : (
                <button
                  className="bg-black py-[0.2%] text-white w-[10%] my-[4%]"
                  onClick={handleSubmit}
                >
                  SUBMIT
                </button>
              )}
            </div>
            {result !== undefined ? (
              <div>
                <p>Your Score: {result.score}</p>
                <p>Total Score: {result.totalScore}</p>
                <p>Percentage: {(result.score / result.totalScore) * 100} %</p>
              </div>
            ) : null}
          </div>
        ) : null}
      </div>
    </div>
  );
};

export default StartExam;
