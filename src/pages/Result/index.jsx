import { Avatar, Progress } from "antd";
import React, { useEffect, useRef, useState } from "react";
import { RiErrorWarningLine } from "react-icons/ri";
import { RxLapTimer } from "react-icons/rx";
import { TiTick } from "react-icons/ti";
import "./style.css";
import { useGetReportByIdQuery } from "../../features/reports/getReportByIdApiSlice";
import { useParams } from "react-router-dom";
import { selectCurrentUser } from "../../features/auth/authSlice";
import { useSelector } from "react-redux";
import { useGetQuizesByIdQuery } from "../../features/quizes/quizByIdApiSlice";
import QuestionCard from "./components/QuestionCards";
import Spinner from "../../components/Others/Spinner";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";
import "jspdf-autotable";
import ButtonLoader from "../../components/Others/ButtonLoader";

const Result = () => {
  const user = useSelector(selectCurrentUser);
  const [reportLoading, setReportLoading] = useState(false);
  const reportContentRef = useRef(null);
  const { id } = useParams();
  let result = null;
  let quiz = null;
  const [percentage, setPercentage] = useState();
  const { data, isLoading, isSuccess, isError, error } =
    useGetReportByIdQuery(id);

  const generateAndDownloadPDF = () => {
    const reportContent = reportContentRef.current;

    if (!reportContent) {
      console.error("Report content not found.");
      return;
    }
    setReportLoading(true);

    const doc = new jsPDF({
      unit: "px",
      format: "a1",
      orientation: "landscape",
    });

    const pageWidth = doc.internal.pageSize.getWidth();
    const pageHeight = doc.internal.pageSize.getHeight();

    html2canvas(reportContent).then((canvas) => {
      const contentHeight = canvas.height;

      const totalPages = Math.ceil(contentHeight / pageHeight);

      for (let i = 0; i < totalPages; i++) {
        const startY = i * pageHeight;

        const newCanvas = document.createElement("canvas");
        newCanvas.width = canvas.width;
        newCanvas.height = Math.min(pageHeight, contentHeight - startY);

        const context = newCanvas.getContext("2d");
        context.drawImage(
          canvas,
          0,
          startY,
          canvas.width,
          newCanvas.height,
          0,
          0,
          canvas.width,
          newCanvas.height
        );

        doc.addImage(newCanvas, "PNG", 0, 0, pageWidth, pageHeight);

        if (i < totalPages - 1) {
          doc.addPage();
        }
      }

      doc.save("report.pdf");
      setReportLoading(false);
    });
  };

  if (data) {
    result = data.data;
    console.log(result);
  }

  const { data: quizData } = useGetQuizesByIdQuery(result?.quizId);

  if (quizData) {
    quiz = quizData.data;
    console.log(quiz);
  }

  const formatDate = (timestamp) => {
    const date = new Date(timestamp);
    const result = date.toDateString();
    return result;
  };

  const formatTime = (timestamp) => {
    const date = new Date(timestamp);
    const hours = date.getHours();
    const minutes = "0" + date.getMinutes();
    const seconds = "0" + date.getSeconds();
    const formattedTime =
      hours + ":" + minutes.substr(-2) + ":" + seconds.substr(-2);

    return formattedTime;
  };

  function timeDifference(timestamp1, timestamp2) {
    const date1 = new Date(timestamp1);
    const date2 = new Date(timestamp2);
    let difference = date2.getTime() - date1.getTime();

    const minutesDifference = Math.floor(difference / 1000 / 60);
    difference -= minutesDifference * 1000 * 60;

    const secondsDifference = Math.floor(difference / 1000);

    return minutesDifference + " : " + secondsDifference + " sec ";
  }

  useEffect(() => {
    if (result !== null) {
      const value = (result.score / result.totalScore) * 100;
      console.log(result.score);
      setPercentage(value);
    }
  }, [result]);

  return (
    <div className="w-full bg-inputBg  pt-[2%] ">
      <div className="flex justify-end  md:px-[8%] px-[3%]">
        <button
          className="md:w-[20%] w-[50%] bg-violet py-[0.5%] rounded-md text-white hover:bg-purple-700 hover:text-gray transition-colors duration-300 flex items-center justify-center"
          disabled={reportLoading}
          onClick={generateAndDownloadPDF}
          type="submit"
        >
          {reportLoading ? (
            <ButtonLoader />
          ) : (
            <p className="text-[20px] font-medium">Download Report</p>
          )}
        </button>
      </div>

      <div
        className="w-full py-[5%] md:px-[8%] px-[3%] h-full"
        id="report-content"
        ref={reportContentRef}
      >
        {result !== null ? (
          <>
            <div className="border-[2px] border-lightGray rounded-md px-[2%] py-[3%] bg-white">
              <p className="font-bold font-poppins text-cardText md:text-[18px] text-[15px]">
                Respondent
              </p>
              <div className="flex flex-row mt-[2%]">
                <Avatar
                  style={{
                    backgroundColor: "purple",
                  }}
                  size="large"
                >
                  {user.name[0]}
                </Avatar>
                <p className="md:mx-[1%] mx-[3%] font-poppins md:mt-[0.6%] mt-[3.5%] font-bold md:text-[18px] text-[16px] tracking-wider">
                  {user.name}
                </p>
              </div>
            </div>
            <div className="flex md:flex-row flex-col justify-between my-[2%]">
              <div className="md:w-[50%] w-full border-[2px] border-lightGray rounded-md px-[2%] py-[3%] bg-white">
                <p className="font-bold text-cardText font-poppins md:text-[18px] text-[15px]">
                  Result
                </p>
                <div className="flex flex-row">
                  <div className="w-[50%]">
                    <div className="flex flex-row py-[4%]">
                      {percentage >= 70 ? (
                        <>
                          <TiTick className="md:w-[10%] w-[15%] h-[10%] text-green-500" />
                          <p className="md:text-[20px] text-[15px] font-poppins text-green-500 font-bold">
                            Test Passed
                          </p>
                        </>
                      ) : (
                        <>
                          <RiErrorWarningLine className="md:w-[10%] w-[15%] h-[10%] text-red" />
                          <p className="md:text-[20px]  text-[15px] font-poppins text-red font-bold">
                            Test Failed
                          </p>
                        </>
                      )}
                    </div>
                    <div className="my-[4%]">
                      <p className="font-bold font-poppins text-cardText text-[18px]">
                        Grade
                      </p>
                      {percentage >= 70 ? (
                        <p className="font-bold text-green-500  md:text-[20px] text-[15px]">
                          A
                        </p>
                      ) : (
                        <p className="font-bold text-red  md:text-[20px] text-[15px]">
                          F
                        </p>
                      )}
                    </div>
                  </div>
                  <div className="w-[50%]">
                    <Progress
                      type="dashboard"
                      percent={percentage?.toFixed(2)}
                      gapDegree={30}
                    />
                  </div>
                </div>
              </div>
              <div className="md:w-[49%] w-full border-[2px] border-lightGray rounded-md md:px-[2%] px-[4%] md:my-0 my-4 py-[3%] bg-white">
                <p className="font-bold font-poppins text-cardText text-[18px]">
                  Time
                </p>
                <div className="flex flex-row my-3">
                  <RxLapTimer className=" text-violet md:w-[5%] w-[10%] h-[5%]" />
                  <p className="font-bold font-poppins text-violet text-[22px] mx-2">
                    Total Time
                  </p>
                </div>
                <p className="font-bold md:text-[20px] text-[18px] mx-5">
                  {timeDifference(result.quizStarted, result.quizEnded)}
                </p>
                <div className="flex md:flex-row flex-col justify-between pr-[14%]">
                  <div className="flex flex-row my-7 ">
                    <p className="font-bold font-poppins text-cardText text-[16px] mx-2">
                      Start Time
                    </p>
                    <p className="font-bold font-poppins text-[16px] mx-5">
                      {formatTime(result.quizStarted)}
                    </p>
                  </div>
                  <div className="flex flex-row my-7">
                    <p className="font-bold font-poppins text-cardText text-[16px] mx-2">
                      Date
                    </p>
                    <p className="font-bold font-poppins text-[16px] mx-5">
                      {formatDate(result.createdAt)}
                    </p>
                  </div>
                </div>
                <div className="flex flex-row my-7">
                  <p className="font-bold font-poppins text-cardText text-[16px] mx-2">
                    End Time
                  </p>
                  <p className="font-bold font-poppins text-[16px] mx-5">
                    {formatTime(result.quizEnded)}
                  </p>
                </div>
              </div>
            </div>
            <div className=" border-[2px] border-lightGray rounded-md px-[2%] py-[3%] bg-white">
              <p className="font-bold font-poppins text-cardText text-[18px]">
                Quiz Answers
              </p>
              {quiz !== null && (
                <div>
                  <QuestionCard quiz={quiz} result={result} />
                </div>
              )}
            </div>
          </>
        ) : (
          <Spinner />
        )}
      </div>
    </div>
  );
};

export default Result;
