import React from "react";
import { useNavigate } from "react-router-dom";

const ActivationEmail = () => {
  const navigate = useNavigate();
  return (
    <>
      <div className="py-[7%]  background-image">
        <div className="w-[60%] ml-[24%] mt-[4%]">
          <p className="font-bold text-[30px] w-[60%]   text-white ">
            Subscribe, Learn and Test cyber security and auditing skills with a
            few clicks.
          </p>
        </div>
      </div>
      <p className="text-center font-poppins text-[30px] font-bold text-[#6C45F6]">
        Email Verified
      </p>
      <div className="px-[21%] ">
        <p className="text-justify font-poppins text-[22px] my-[2%]  w-[100%] text-[#383838]">
          You are almost ready to embark on a new journey with Prescient
          Academy. Click below on the button to log in to your account.
        </p>
        <button
          className="sm:w-[100%] lg:w-[80%] xl:w-[30%]  h-[52px] bg-violet  rounded-md text-white hover:bg-purple-700 hover:text-gray transition-colors duration-300 flex items-center justify-center my-[3%]"
          onClick={() => navigate("/", { replace: true })}
        >
          Login to your wAI account
        </button>
      </div>
    </>
  );
};

export default ActivationEmail;
