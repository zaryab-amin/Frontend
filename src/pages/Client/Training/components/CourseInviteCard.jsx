import React from "react";
import Cards from "../../../../assets/assets/cardImage.png";
import { BsBookFill } from "react-icons/bs";
import { useNavigate } from "react-router-dom";

const CourseInviteCard = ({ invite, handleCourse, id }) => {
  const navigate = useNavigate();
  return (
    <div
      className="flex flex-col rounded-md cursor-pointer bg-white md:pt-[2%] pt-[4%] pb-[1%] md:px-[2%] px-[4%] sm:w-full md:w-[48%] lg:w-[48%] xl:w-[31%] w-full mx-[1%] md:mb-[2%] mb-[5%] shadow-lg transform transition-transform duration-300 hover:bg-gray  hover:shadow-xl hover:scale-105"
      onClick={() => handleCourse(invite?.course)}
    >
      <div className=" rounded-lg    border-[2px] border-lightGray">
        <img
          src={invite?.course?.courseImage}
          className="w-full h-[20vh] rounded-lg object-cover border-[2px] border-lightGray"
        />
      </div>
      <div className="flex flex-row justify-between mt-[8%] pr-[3%] h-[5vh]">
        <p className=" font-poppins md:text-[16px] text-[14px] font-bold">
          {invite?.course.courseName}
        </p>
      </div>
      <div className="flex flex-row justify-between mt-[10%] pr-[3%]">
        <div className="w-[60%] flex flex-row">
          <BsBookFill className="w-[8%] text-violet mx-[2%] my-[1%]  h-[70%]" />
          <p className=" font-poppins md:text-[16px] text-[15px] font-normal text-cardText">
            {invite?.course.lectures.length} Lectures
          </p>
        </div>
        <div className="w-[50%] flex justify-end">
          <p className=" font-poppins font-bold md:text-[20px] text-[18px] text-violet">
            ${invite?.course?.coursePrice}
          </p>
        </div>
      </div>
    </div>
  );
};

export default CourseInviteCard;
