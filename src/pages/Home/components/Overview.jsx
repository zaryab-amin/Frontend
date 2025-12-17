import React, { useEffect, useState } from "react";
import { MdBusinessCenter } from "react-icons/md";
import { AiOutlineClose } from "react-icons/ai";
import { useGetQuizesByIdQuery } from "../../../features/quizes/quizByIdApiSlice";
import UserTable from "./UserDetailTable";
import { useGetReportsByQuizIdQuery } from "../../../features/reports/getReportbyQuizIdApiSlice";

const Overview = ({ quizId, setOverviewModel }) => {
  const { data, isLoading, isSuccess, isError, error } =
    useGetQuizesByIdQuery(quizId);

  const [quiz, setQuiz] = useState(null);

  useEffect(() => {
    if (data) {
      setQuiz(data.data);
    }
  }, [data]);

  let responses = [];
  const { data: reportData } = useGetReportsByQuizIdQuery(quizId);

  if (data) {
    console.log("data: " + data);
    responses = reportData.data;
  }

  return (
    <div className=" justify-left my-[3%] w-full">
      {" "}
      {quiz !== null ? (
        <>
          <div className="flex flex-row justify-between">
            <p className="font-bold text-[20px] text-heading">{quiz.name}</p>
            <AiOutlineClose
              className="w-[20px] h-[20px] mr-5 text-black cursor-pointer"
              onClick={() => setOverviewModel(false)}
            />
          </div>

          <div className="bg-white py-5  rounded-md border-[1px] border-lightGray  my-5">
            <div className="flex md:flex-row flex-col ml-[20%] ">
              <div className="flex flex-row p-6 w-[24%] mr-10 ">
                <div className="border-[1px] py-4 px-4 rounded-md border-gray">
                  <MdBusinessCenter className="w-[30px] h-[30px] text-violet" />
                </div>
                <div className="mx-3">
                  <p className="font-bold text-[25px] text-heading">
                    {quiz.questions.length}
                  </p>
                  <p className=" text-cardText">Questions</p>
                </div>
              </div>
              <div className="flex flex-row p-6 w-[24%] md:mx-6 mx-0">
                <div className="border-[1px] py-4 px-4 rounded-md border-gray">
                  <MdBusinessCenter className="w-[30px] h-[30px] text-violet" />
                </div>
                <div className="mx-3">
                  <p className="font-bold text-[25px] text-heading">
                    {responses.length}
                  </p>
                  <p className=" text-cardText">Responses</p>
                </div>
              </div>
            </div>
          </div>
        </>
      ) : (
        <p>loading...</p>
      )}
    </div>
  );
};

export default Overview;
