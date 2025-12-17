import React from "react";
import { BsFillTrash3Fill } from "react-icons/bs";

const DeleteQuizModal = ({
  setDeleteModal,
  handleDeleteQuestion,
  selectIndex,
  ...rest
}) => {
  return (
    <div className="flex flex-col items-center py-[4%]">
      <div className="border-[6px] p-2 rounded-full border-rose-600">
        <BsFillTrash3Fill className="w-[30px] h-[30px] text-rose-600" />
      </div>
      <p className="w-[80%] text-center mt-7 mb-3 font-bold text-[18px]">
        Are you sure ?
      </p>
      <p className="w-[80%] text-center  text-cardText text-[18px]">
        Do you really want to delete this question? This process cannot be
        undone
      </p>
      <div className="flex flex-row justify-center w-[100%] mt-3">
        <button
          className=" text-violet border-[1px] border-violet rounded-lg w-[20%] p-2 mx-2"
          onClick={() => setDeleteModal(false)}
        >
          Cancel
        </button>
        <button
          className="bg-red rounded-lg w-[20%] p-2 mx-2 text-white"
          onClick={() => handleDeleteQuestion(selectIndex)}
        >
          Delete
        </button>
      </div>
    </div>
  );
};

export default DeleteQuizModal;
