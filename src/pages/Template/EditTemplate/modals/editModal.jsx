import React from "react";
import { AiOutlineClose } from "react-icons/ai";
// import { GoCloudUpload } from "react-icons/go";

const EditModal = ({ setTemplateModal, handleEdit, ...rest }) => {
  return (
    <>
      <div className="flex justify-end">
        <AiOutlineClose
          className="w-[20px] h-[20px] mr-5"
          onClick={() => setTemplateModal(false)}
        />
      </div>
      <div className="flex flex-col items-center py-[4%]">
        {/* <GoCloudUpload className="w-[80px] h-[80px] text-green-400" /> */}
        <p className="w-[80%] text-center mt-7 mb-3 font-bold text-[18px]">
          Thank you
        </p>
        <p className="w-[80%] text-center  text-cardText text-[18px]">
          Are you sure you want to continue to publish? How do you wish to
          proceed
        </p>
        <div className="flex flex-row justify-center w-[100%] mt-3">
          <button
            className=" text-violet border-[1px] border-violet rounded-lg w-[20%] p-2 mx-2"
            onClick={() => setTemplateModal(false)}
          >
            Cancel
          </button>
          <button
            className="bg-violet rounded-lg w-[20%] p-2 mx-2 text-white"
            onClick={handleEdit}
          >
            Edit{" "}
          </button>
        </div>
      </div>
    </>
  );
};

export default EditModal;
