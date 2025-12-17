import React from "react";
import { FcInvite } from "react-icons/fc";
import ButtonLoader from "../../../components/Others/ButtonLoader";

const ShareModal = ({
  setShowConfirmModal,
  handleShare,
  isLoading,
  ...rest
}) => {
  return (
    <div className="flex flex-col items-center py-[4%]">
      <div className="p-2 rounded-full ">
        <FcInvite className="w-[50px] h-[50px] " />
      </div>
      <p className="w-[80%] text-center mt-7 mb-3 font-bold text-[18px]">
        Are you sure ?
      </p>
      <p className="w-[80%] text-center  text-cardText text-[18px]">
        Are you sure you want to send these invites? This action cannot be
        undone!
      </p>
      <div className="flex flex-row justify-center w-[100%] mt-3">
        <button
          className=" text-red border-[1px] border-red rounded-lg w-[20%] p-2 mx-2"
          onClick={() => setShowConfirmModal(false)}
        >
          Cancel
        </button>
        <button
          className="bg-green-500 rounded-lg w-[20%] p-2 mx-2 text-white"
          onClick={() => handleShare()}
        >
          {isLoading ? (
            <div className="flex flex-col items-center justify-center">
              {" "}
              <ButtonLoader />{" "}
            </div>
          ) : (
            "Send Invite"
          )}
        </button>
      </div>
    </div>
  );
};

export default ShareModal;
