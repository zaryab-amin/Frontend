import React, { useEffect, useState } from "react";
import Cards from "../../../../assets/assets/cardImage.png";
import Empty from "../../../../assets/assets/empty-box.png";
import { useGetQuizInvitesByUserQuery } from "../../../../features/quizes/quizApiSlice";
import Spinner from "../../../../components/Others/Spinner";

const InvitedQuizCard = ({ handleClick, formatDate, ...rest }) => {
  const [invites, setInvites] = useState([]);
  const { data: quizInvites, isLoading } = useGetQuizInvitesByUserQuery();
  useEffect(() => {
    console.log("quizInvites------------------->", quizInvites);
    if (quizInvites) {
      setInvites(quizInvites.data);
    }
  }, [quizInvites]);

  return (
    <>
      {isLoading ? (
        <Spinner />
      ) : invites.length > 0 ? (
        <div className="flex md:flex-row flex-col flex-wrap justify-left my-[3%] w-full">
          {invites.map((invite) => (
            <div
              className="flex flex-col rounded-md bg-white md:pt-[1.5%] pt-[5%] pb-[1%] md:px-[1%] px-[3%] w-[31%] sm:w-full md:w-[48%] lg:w-[48%] xl:w-[31%] mx-[1%] md:mb-[2%] mb-[5%] shadow-lg transform transition-transform duration-300 hover:bg-gray  hover:shadow-xl hover:scale-105 cursor-pointer"
              onClick={() => handleClick(invite.quiz.quizId)}
            >
              <div className=" rounded-md border-[2px] border-lightGray">
                <img
                  src={Cards}
                  className="w-full h-[20vh] rounded-md object-cover border-[2px] border-lightGray"
                />
              </div>
              <div className="flex flex-row justify-between mt-[8%] pr-[3%] h-[5vh]">
                <p className=" font-poppins text-[16px] sm:text-[13px] md:text-[14px] lg:text-[14px] xl:text-[16px] font-bold text-heading">
                  {invite.quiz?.name}
                </p>
              </div>
              <div className="flex flex-row justify-between mt-[2%] pr-[3%] h-[5vh]">
                <p>Invited By</p>
                <p className=" font-poppins text-[16px] sm:text-[13px] md:text-[14px] lg:text-[14px] xl:text-[16px] font-bold text-heading">
                  {invite.invitedBy.name}
                </p>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="flex justify-center">
          <img src={Empty} />
        </div>
      )}
    </>
  );
};

export default InvitedQuizCard;
