import { Avatar } from "antd";
import React from "react";
import { BiArrowBack } from "react-icons/bi";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { selectCurrentUser } from "../../features/auth/authSlice";

/**
 * @function PublishButton
 * @description A button component that is used to publish a quiz.
 * @param {function} props.setTemplateModal - A function that sets the template modal visibility.
 * @returns {JSX.Element} A button element.
 */
function PublishButton(props) {
  return (
    <div className="flex flex-row w-[20%]  justify-end">
      <button
        className="border-[1px] font-poppins font-semibold border-violet bg-violet text-white text-[16px] rounded-md md:w-[30%] w-[100%] mx-[5%] py-2 transition-all duration-300 hover:bg-purple-600 hover:border-purple-600 hover:text-gray-100 transform hover:scale-105"
        onClick={() => props.setTemplateModal(true)}
      >
        Publish
      </button>
    </div>
  );
}

const QuizTopBar = ({
  setTemplateModal,
  quizName,
  setShowSIdebar,
  ...rest
}) => {
  const navigate = useNavigate();
  const user = useSelector(selectCurrentUser);
  return (
    <div className="flex flex-row justify-between flex-wrap px-[2%] py-[1%] border-b-[1px] border-b-gray">
      <div className="flex flex-row w-[40%]">
        <BiArrowBack
          className="w-[3%] h-[70%] "
          cursor="pointer"
          onClick={() => {
            setShowSIdebar(true);
            navigate("/home");
          }}
        />
        <p className=" font-bold text-[20px] mx-4">{quizName}</p>
      </div>
      <PublishButton setTemplateModal={setTemplateModal}></PublishButton>
    </div>
  );
};

export default QuizTopBar;
