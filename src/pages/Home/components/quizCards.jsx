import { Avatar, Dropdown, Tooltip } from "antd";
import React, { useEffect, useState } from "react";
import Cards from "../../../assets/assets/cardImage.png";
import { BsThreeDots } from "react-icons/bs";
import { AiOutlineUser } from "react-icons/ai";
import { RiTimer2Fill } from "react-icons/ri";
import { useGetReportsByQuizIdQuery } from "../../../features/reports/getReportbyQuizIdApiSlice";

const QuizCards = ({
  quiz,
  setQuizId,
  unPublishedMenu,
  publishedMenu,
  formatDate,
  templateMenu,
  type,
  ...rest
}) => {
  let responses = [];
  const [id, setId] = useState(null);
  const { data, isLoading, isSuccess, isError, error } =
    useGetReportsByQuizIdQuery(quiz.quizId);

  useEffect(() => {
    console.log(quiz);
    if (type === "quiz") {
      setId(quiz.quizId);
    } else {
      setId(quiz.templateId);
    }
  }, [quiz]);

  if (data) {
    console.log("report", data);
    responses = data.data;
  }
  return (
    <div
      className="flex flex-col rounded-md bg-white md:pt-[1.5%] pt-[5%] pb-[1%] md:px-[1%] px-[3%] w-[31%] sm:w-full md:w-[48%] lg:w-[48%] xl:w-[31%] mx-[1%] md:mb-[2%] mb-[5%] shadow-lg transform transition-transform duration-300"
      onClick={() => setQuizId(id)}
    >
      <div className=" rounded-md border-[2px] border-lightGray">
        <img
          src={Cards}
          className="w-full h-[20vh] rounded-md object-cover border-[2px] border-lightGray"
        />
      </div>
      <div className="flex flex-row justify-between mt-[8%] pr-[3%] h-[5vh]">
        <p className=" font-poppins text-[16px] sm:text-[13px] md:text-[14px] lg:text-[14px] xl:text-[16px] font-bold text-heading">
          {quiz.name}
        </p>

        <Dropdown
          overlay={
            quiz.isPublished === false
              ? unPublishedMenu
              : quiz.isPublished === true
              ? publishedMenu
              : templateMenu
          }
          placement="bottomRight"
          trigger={["click"]}
          arrow
          onClick={() => setQuizId(quiz.quizId)}
        >
          <BsThreeDots
            className="w-[10%] h-[70%] text-heading cursor-pointer"
            onClick={() => setQuizId(quiz.quizId)}
          />
        </Dropdown>
      </div>
      <div className="flex flex-row justify-between mt-[1%] pr-[3%]">
        <div className="w-[60%] flex flex-row">
          <p className=" font-poppins md:text-[16px] text-[15px] font-normal text-cardText">
            {quiz.quizType}
          </p>
        </div>
        <div className="w-[50%] flex justify-end">
          <p className=" font-poppins font-bold md:text-[20px] text-[18px] text-violet">
            ${quiz.quizPrice}
          </p>
        </div>
      </div>
      <div className="flex flex-row justify-between mt-[3%] pr-[3%]">
        <div className="w-[60%]">
          {type === "quiz" && (
            <p className=" font-poppins text-[16px] sm:text-[13px] md:text-[14px] lg:text-[14px] xl:text-[16px] font-medium text-cardText">
              {responses.length} responses
            </p>
          )}

          <div className="mt-[2%]">
            {responses.length > 0 && responses.length <= 4 && (
              <Avatar.Group>
                {Array.from({ length: responses.length }, (_, index) => (
                  <Avatar
                    key={index}
                    src="https://joesch.moe/api/v1/random?key=1"
                  />
                ))}
              </Avatar.Group>
            )}
          </div>
        </div>
        <div className="w-[50%]">
          <p className=" font-poppins text-[16px] sm:text-[13px] md:text-[14px] lg:text-[14px] xl:text-[16px] font-medium text-cardText">
            Last Edit
          </p>
          <div className="flex flex-row my-1">
            <RiTimer2Fill className="w-[14%] h-[70%] mt-[0.5%]" />
            <p className=" mx-[2%] text-[16px] sm:text-[11px] md:text-[13px] lg:text-[14px] xl:text-[16px] text-heading">
              {formatDate(quiz.updatedAt)}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default QuizCards;
