import React from "react";

const QuestionCard = ({ quiz, result, ...rest }) => {
  console.log(quiz);
  console.log(result);

  return (
    <div>
      {quiz.questions.map((question, q_index) => (
        <div className="border-[2px] border-lightGray w-[100%] rounded-lg bg-white py-[3%] px-[8%] my-[1%]">
          <p className="font-bold text-cardText text-[20px]">
            Question number {question.question_number}
          </p>
          <p className="font-bold text-cardText text-[16px] my-2">
            {question.question}
          </p>
          {question.questionType !== "descriptiveQuestion" ? (
            <>
              {question.options.map((option, i) => {
                console.log("question", q_index + 1);
                console.log("i", i);
                console.log(
                  quiz.answers[q_index + 1],
                  result.attempted_questions[q_index + 1] - 1
                );
                return (
                  <div key={i}>
                    <div className={`flex flex-row my-4 mx-10`}>
                      <p
                        className={`mx-3 text-tableText border-[2px] w-[70%] py-2 px-5 border-lightGray rounded-lg ${
                          i === quiz.answers[q_index + 1]
                            ? "bg-green-300"
                            : i === result.attempted_questions[q_index + 1]
                            ? "bg-rose-400"
                            : "bg-white"
                        }`}
                      >
                        {option.value}
                      </p>
                    </div>
                  </div>
                );
              })}
            </>
          ) : (
            <>
              {result?.descriptive_answers !== null && (
                <p>{result?.descriptive_answers[q_index + 1]}</p>
              )}
            </>
          )}
        </div>
      ))}
    </div>
  );
};

export default QuestionCard;
