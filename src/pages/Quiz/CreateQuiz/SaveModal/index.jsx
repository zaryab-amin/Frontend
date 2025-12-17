import React from "react";
import { AiOutlineClose } from "react-icons/ai";
// import { GoCloudUpload } from "react-icons/go";

const SaveModal = ({ setTemplateModal, handleSave, isLoading, ...rest }) => {
  return (
    <div className="w-[100%]">
      <div className="flex justify-end">
        <AiOutlineClose
          className="w-[20px] h-[20px] mr-5"
          onClick={() => setTemplateModal(false)}
        />
      </div>
      <div className="flex flex-col justify-center items-center py-[4%]">
        {/* <GoCloudUpload className="sm:w-[60px] md:w-[80px] h-[80px] text-green-400 font-bold" /> */}
        <p className="w-[100%] text-center sm:mt-2 md:mt-7 mb-3 font-poppins font-bold sm:text-[15px] md:text-[20px]">
          Thank you
        </p>
        <p className="w-[100%] text-center  text-cardText sm:text-[15px] md:text-[18px] font-poppins">
          Are you sure you want to continue to publish? How do you wish to
          proceed
        </p>
        <div className="flex flex-row justify-center w-[100%] mt-5">
          <button
            className=" text-red border-[1px] border-red rounded-lg sm:w-[40%] md:w-[20%] p-2 mx-2"
            onClick={() => setTemplateModal(false)}
          >
            Cancel
          </button>
          <button
            className="border-[2px] border-violet bg-violet text-white rounded-lg sm:w-[40%] md:w-[20%] mx-[2%] transition-all duration-300 hover:bg-purple-600 hover:border-purple-600 hover:text-gray-100 transform hover:scale-105 flex items-center justify-center"
            onClick={handleSave}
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
              <p className="text-[15px] font-medium">Save</p>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

export default SaveModal;
