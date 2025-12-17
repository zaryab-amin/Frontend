import { Dropdown, Menu } from "antd";
import React from "react";
import { BsThreeDots } from "react-icons/bs";
import { GrView } from "react-icons/gr";
import { MdFileDownload } from "react-icons/md";
import { useNavigate } from "react-router-dom";

const CertificateCard = ({ id, title, image, date }) => {
  const navigate = useNavigate();
  function formatTimestamp(timestamp) {
    const date = new Date(timestamp);
    const daysOfWeek = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
    const monthsOfYear = [
      "January",
      "February",
      "March",
      "April",
      "May",
      "June",
      "July",
      "August",
      "September",
      "October",
      "November",
      "December",
    ];

    const day = daysOfWeek[date.getDay()];
    const dateOfMonth = date.getDate();
    const month = monthsOfYear[date.getMonth()];
    const year = date.getFullYear();
    const formattedDateTime = `${day} ${dateOfMonth}, ${month}, ${year} `;
    return formattedDateTime;
  }

  const handleView = () => {
    navigate(`/certificate/${id}`);
  };

  const publishedMenu = (
    <Menu>
      <Menu.Item key="1">
        <div className="flex flex-row" onClick={handleView}>
          <GrView className="w-[20px] h-[20px] mr-2 rounded-lg text-[#F2AA3E]" />
          <a target="_blank" rel="noopener noreferrer">
            View
          </a>
        </div>
      </Menu.Item>
    </Menu>
  );
  return (
    <div
      className="flex flex-col rounded-md bg-white md:pt-[1.5%] pt-[5%] pb-[1%] md:px-[1%] px-[3%] w-[31%] sm:w-full md:w-[48%] lg:w-[48%] xl:w-[31%] mx-[1%] md:mb-[2%] mb-[5%] shadow-lg transform transition-transform duration-300 hover:bg-gray  hover:shadow-xl hover:scale-105 cursor-pointer"
      //   onClick={() => handleClick(quizes.quizId)}
    >
      <div className=" rounded-md border-[2px] border-lightGray">
        <img
          src={image}
          className="w-full h-[20vh] rounded-md object-cover border-[2px] border-lightGray"
        />
      </div>
      <div className="flex flex-row justify-between mt-[8%] pr-[3%] h-[5vh]">
        <p className=" font-poppins text-[16px] sm:text-[13px] md:text-[14px] lg:text-[14px] xl:text-[16px] font-bold text-heading">
          {title}
        </p>
        <Dropdown
          overlay={publishedMenu}
          placement="bottomRight"
          trigger={["click"]}
          arrow
          //   onClick={() => setQuizId(quiz.quizId)}
        >
          <BsThreeDots
            className="w-[10%] h-[70%] text-heading cursor-pointer"
            // onClick={() => setQuizId(quiz.quizId)}
          />
        </Dropdown>
      </div>
      <div className="flex flex-row justify-between mt-[1%] pr-[3%]">
        <div className="w-[60%] flex flex-row">
          <p className=" font-poppins md:text-[16px] text-[15px] font-normal text-cardText">
            {formatTimestamp(date)}
          </p>
        </div>
      </div>
    </div>
  );
};

export default CertificateCard;
