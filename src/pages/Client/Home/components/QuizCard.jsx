import React from "react";
import Cards from "../../../../assets/assets/cardImage.png";

const QuizCard = ({ quizes, handleClick, formatDate, ...rest }) => {
  return (
    <div
      className="flex flex-col rounded-md bg-white md:pt-[1.5%] pt-[5%] pb-[1%] md:px-[1%] px-[3%] w-[31%] sm:w-full md:w-[48%] lg:w-[48%] xl:w-[31%] mx-[1%] md:mb-[2%] mb-[5%] shadow-lg transform transition-transform duration-300 hover:bg-gray  hover:shadow-xl hover:scale-105 cursor-pointer"
      onClick={() => handleClick(quizes.quizId)}
    >
      <div className=" rounded-md border-[2px] border-lightGray">
        <img
          src={Cards}
          className="w-full h-[20vh] rounded-md object-cover border-[2px] border-lightGray"
        />
      </div>
      <div className="flex flex-row justify-between mt-[8%] pr-[3%] h-[5vh]">
        <p className=" font-poppins text-[16px] sm:text-[13px] md:text-[14px] lg:text-[14px] xl:text-[16px] font-bold text-heading">
          {quizes.name}
        </p>
      </div>
      <div className="flex flex-row justify-between mt-[1%] pr-[3%]">
        <div className="w-[60%] flex flex-row">
          <p className=" font-poppins md:text-[16px] text-[15px] font-normal text-cardText">
            {quizes.quizType}
          </p>
        </div>
        <div className="w-[50%] flex justify-end">
          <p className=" font-poppins font-bold md:text-[20px] text-[18px] text-violet">
            ${quizes.quizPrice}
          </p>
        </div>
      </div>
    </div>
  );
};

export default QuizCard;
