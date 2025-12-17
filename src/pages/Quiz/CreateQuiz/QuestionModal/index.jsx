import React from "react";
import { AiOutlineClose } from "react-icons/ai";

const QuestionModal = ({
  setShowModal,
  questionOption,
  setQuestionType,
  questionType,
  handleAddQuestion,
  ...rest
}) => {
  return (
    <>
      <div className="sm:w-[100%] lg:w-[100%] justify-start items-center flex overflow-x-hidden overflow-y-auto fixed inset-0 z-50 outline-none focus:outline-none">
        <div className="relative my-6 mx-auto sm:max-w-xl lg:max-w-3xl">
          <div className="border-0 rounded-lg shadow-lg relative flex flex-col w-[50vh] h-full bg-white outline-none focus:outline-none">
            <div className="flex items-start justify-between p-5 border-b border-solid border-slate-200 rounded-t">
              <h3 className="text-[18px] text-heading font-poppins font-semibold">
                Select Question type
              </h3>
              <AiOutlineClose
                className="w-[20px] h-[20px] mr-5 text-black cursor-pointer"
                onClick={() => setShowModal(false)}
              />
            </div>
            <div className="flex flex-row w-[100vh]">
              <div className="w-[50%]  py-[2%]">
                {questionOption.map((questionType, i) => (
                  <div
                    className="flex flex-row justify-left py-5 px-[2%] hover:bg-input cursor-pointer"
                    onClick={() => handleAddQuestion(questionType.type)}
                  >
                    <img src={questionType.img} className="w-[30px] mx-2" />
                    <p className="text-[18px] mt-[1%] text-tableText">
                      {questionType.title}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="opacity-25 fixed inset-0 z-40 bg-black"></div>
    </>
  );
};

export default QuestionModal;
