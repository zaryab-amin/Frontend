import React, { useState } from "react";

const QuestionSection = ({ question, onAnswerSelect, onDescriptiveAnswer }) => {
  const [selectedOption, setSelectedOption] = useState("");

  const handleDescriptiveChange = (e) => {
    onDescriptiveAnswer(question.question_number, e.target.value);
  };

  const handleOptionChange = (optionNumber) => {
    setSelectedOption(optionNumber);
    onAnswerSelect(question.question_number, optionNumber);
  };

  return (
    <div className="border-[2px] border-lightGray md:w-[70%] w-[90%] rounded-md bg-white py-[3%] px-[8%] md:my-[1%] my-[3%]">
      <p className="font-bold text-heading md:text-[20px] text-[15px]">
        Question number {question.question_number}
      </p>
      <p className="font-bold text-heading md:text-[16px] text-[14px] my-2">
        {question.question}
      </p>
      {question.questionType === "descriptiveQuestion" ? (
        <div className="flex flex-row md:my-4 my-3 md:mx-10 mx-1">
          <textarea
            className="border-2 rounded-lg w-full h-[10vh] px-4 py-3"
            onChange={handleDescriptiveChange}
          ></textarea>
        </div>
      ) : (
        question.options.map((option) => (
          <div
            className="flex flex-row md:my-4 my-3 md:mx-10 mx-1"
            key={option.optionNumber}
          >
            <input
              id={`option-${option.optionNumber}`}
              name={`question-${question.question_number}`}
              type="radio"
              value={option.optionNumber}
              checked={selectedOption === option.optionNumber}
              onChange={() => handleOptionChange(option.optionNumber)}
            />
            <label
              htmlFor={`option-${option.optionNumber}`}
              className={`radio-label ${
                selectedOption === option.optionNumber ? "selected" : ""
              } mx-[5%] border-[1px] w-full p-2 rounded-md`}
              onClick={(e) => e.preventDefault()}
            >
              {option.value}
            </label>
          </div>
        ))
      )}
    </div>
  );
};

export default QuestionSection;
