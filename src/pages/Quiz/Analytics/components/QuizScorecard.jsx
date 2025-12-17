import React from "react";

const QuizScorecard = ({ icon, divStyle, score, title }) => {
  return (
    <div
      className="sm:w-full md:w-[23%] sm:my-1 md:my-0 rounded-md p-[2%]"
      style={divStyle}
    >
      <p className="text-white tracking-wide font-poppins text-[25px] mb-4 font-bold">
        {title}
      </p>
      {icon}
      <p className="text-white font-bold font-poppins text-[33px] mt-[3%] mb-[1%]">
        {score}
      </p>
    </div>
  );
};

export default QuizScorecard;
