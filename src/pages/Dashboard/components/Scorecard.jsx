import React from "react";

const Scorecard = ({ icon, divStyle, score, title }) => {
  return (
    <div
      className=" sm:w-full lg:w-[23%] sm:my-2 lg:my-0 rounded-md p-[2%]"
      style={divStyle}
    >
      <img src={icon} alt="Course Icon" />
      <p className="text-white font-bold font-poppins text-[33px] mt-[3%] mb-[1%]">
        {score}
      </p>
      <p className="text-white font-normal font-poppins text-[15px] ">
        {title}
      </p>
    </div>
  );
};

export default Scorecard;
