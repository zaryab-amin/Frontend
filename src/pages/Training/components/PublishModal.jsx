import React from "react";
import { useNavigate } from "react-router-dom";
import { RxInfoCircled } from "react-icons/rx";
import { AiOutlineClose, AiTwotoneVideoCamera } from "react-icons/ai";

const PublishModal = ({
  setPublishModal,
  handleCourseStatus,
  course,
  isLoading,
  ...rest
}) => {
  const navigate = useNavigate();
  console.log(course);
  return (
    <>
      <div className="flex justify-end">
        <AiOutlineClose
          className="w-[20px] h-[20px] mr-5"
          onClick={() => setPublishModal(false)}
        />
      </div>
      <div className="flex flex-col items-center py-[4%]">
        <RxInfoCircled className="sm:w-[60px] md:w-[80px] h-[80px] text-yellow-600" />
        <p className="w-[80%] text-center sm:mt-2 md:mt-7 mb-3 font-bold text-[18px]">
          {course?.isPublished ? "Published" : "Not Published"}
        </p>
        <p className="w-[80%] text-center  text-cardText sm:text-[15px] md:text-[18px]">
          Your course is {course?.isPublished ? "published" : "not published"}.
        </p>
        <div className="flex flex-row justify-center w-[100%] mt-3">
          <button
            className=" text-violet border-[1px] border-violet rounded-lg sm:w-[40%] md:w-[30%] p-2 mx-2"
            onClick={() => navigate("/home")}
          >
            Back to Dashboard
          </button>
          <button
            className="border-[2px] border-violet bg-violet text-white rounded-lg sm:w-[50%] md:w-[30%] mx-[2%] transition-all duration-300 hover:bg-purple-600 hover:border-purple-600 hover:text-gray-100 transform hover:scale-105 flex items-center justify-center"
            onClick={handleCourseStatus}
            disabled={isLoading}
          >
            {isLoading ? (
              <svg
                className="animate-spin h-5 w-5 mr-3 text-gray-500"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
              >
                <circle
                  className="opacity-25"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="4"
                  fill="none"
                />
                <circle
                  className="animate-spin spinner"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="4"
                  fill="none"
                />
              </svg>
            ) : (
              <p className="text-[15px] font-medium">
                {course?.isPublished ? "Unpublished" : "Publish"}
              </p>
            )}
          </button>
        </div>
      </div>
    </>
  );
};

export default PublishModal;
