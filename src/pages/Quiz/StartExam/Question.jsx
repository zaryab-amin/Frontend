import React, { useEffect, useState } from "react";

const Question = ({ questionNumber, question, options, handleChange }) => {
  return (
    <div>
      <p>Question {questionNumber}</p>
      <p>{question}</p>
      {options.map((option) => (
        <div className="flex items-center">
          <input
            id="default-radio-2"
            type="radio"
            value={option.optionNumber}
            onChange={handleChange}
            name={questionNumber}
            className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 focus:ring-blue-500 dark:focus:ring-blue-600 dark:ring-offset-gray-800 focus:ring-2 dark:bg-gray-700 dark:border-gray-600"
          />
          <label
            htmlFor="default-radio-2"
            className="ml-2 text-sm font-medium text-gray-900 dark:text-gray-300"
          >
            {option.value}
          </label>
        </div>
      ))}
    </div>
  );
};

export default Question;
