import React, { useEffect, useRef, useState } from "react";
import { AiFillPlayCircle } from "react-icons/ai";
import { useParams } from "react-router-dom";
import { useGetCourseByIdQuery } from "../../../features/courses/getCourseByIdApiSLice";
import { MdEditNote, MdQuiz } from "react-icons/md";
import Spinner from "../../../components/Others/Spinner";
import html2pdf from "html2pdf.js";
import parse from "html-react-parser";

const CourseOverview = () => {
  const { courseId } = useParams();
  const [courses, setCourses] = useState(null);
  const [video, setVideo] = useState(null);
  const [videoShow, setVideoShow] = useState(false);
  const [lectureContent, setLectureContent] = useState(null);
  const [title, setTitle] = useState(null);

  const lectureRef = useRef();

  const { data, isLoading, isSuccess, isError, error } =
    useGetCourseByIdQuery(courseId);

  useEffect(() => {
    if (data) {
      setCourses(data.data);
    }
  }, [data]);

  const handleVideo = (id) => {
    setVideoShow(false);
    setVideo(null);
    setTimeout(() => {
      setVideo(courses.lectures[id].video);
      setVideoShow(true);
    }, 1000);
  };

  const handleLectureContent = (content) => {
    setLectureContent(null);
    setVideoShow(false);
    console.log("content:------------------>", content.lectureContent);
    setLectureContent(content.lectureContent);
    setTitle(content.title); // Set the title for PDF download
  };

  const handleDownloadPDF = () => {
    const element = document.createElement("div");
    element.innerHTML = lectureContent;

    const opt = {
      margin: 1,
      filename: `${title}.pdf`,
      image: { type: "jpeg", quality: 0.98 },
      html2canvas: { scale: 2 },
      jsPDF: { unit: "in", format: "letter", orientation: "portrait" },
    };

    html2pdf().set(opt).from(element).save();
  };

  return (
    <div className="w-full h-screen overflow-hidden pl-[3%] pt-[4%] md:pr-[10%] pr-[3%] bg-inputBg">
      {courses !== null ? (
        <div>
          <p className="font-poppins text-heading font-bold md:text-[30px] text-[17px] leading-10 tracking-wider">
            {courses.courseName}
          </p>
          <div className="flex flex-row justify-between flex-wrap my-[3%]">
            <div className="md:w-[55%] w-full rounded-lg bg-white">
              {videoShow ? (
                <video preload="auto" width="100%" height="240" controls>
                  <source src={video} />
                  Your browser does not support the video tag.
                </video>
              ) : lectureContent === null ? (
                <img
                  src={courses?.courseImage}
                  className="rounded-lg w-full max-h-[400px] object-cover"
                  alt="Course"
                />
              ) : (
                <>
                  <div
                    className="mt-3 px-5 py-3 h-[40vh] overflow-auto "
                    ref={lectureRef}
                  >
                    {parse(lectureContent)}
                  </div>
                  <div className="flex flex-row-reverse my-[2%] px-[2%]">
                    <button
                      className="bg-violet text-white sm:w-[30%] md:w-[25%] py-3 font-semibold rounded-md"
                      onClick={handleDownloadPDF}
                    >
                      Download
                    </button>
                  </div>
                </>
              )}

              <div className="px-[3%] py-[5%]">
                <span className="font-poppins font-bold text-violet border-b-violet border-b-2 pb-[1%] leading-8 text-[20px]">
                  About
                </span>
                <p className="font-poppins mt-5 font-bold text-[20px] text-heading">
                  About Course
                </p>
                <div className="mt-3 leading-10 font-poppins text-[14px] font-extralight text-heading rich-text-content">
                  {parse(courses.description)}
                </div>
              </div>
            </div>
            <div className="w-[40%] rounded-lg bg-white h-[50vh] px-[2%] py-[3%] md:block hidden">
              <div className="flex flex-row justify-between mb-[2%]">
                <p className="font-poppins font-bold text-heading text-[18px]">
                  Course Content
                </p>
              </div>
              <div className="w-full overflow-y-auto h-[40vh]">
                {courses.lectures.map((lecture, index) => (
                  <div key={index}>
                    {lecture.lectureType === "lecture" ? (
                      <div
                        className="flex flex-row justify-between rounded-lg bg-input my-2 p-5 hover:bg-slate-300"
                        onClick={() => handleVideo(index)}
                      >
                        <div className="flex flex-row w-[80%]">
                          <AiFillPlayCircle className="w-[8%] h-[90%] text-white bg-violet rounded-full" />
                          <p className="mx-[2%] my-[1%] font-poppins font-extralight text-[14px]">
                            {lecture.title}
                          </p>
                        </div>
                      </div>
                    ) : lecture.lectureType === "textLecture" ? (
                      <div
                        className="flex flex-row justify-between rounded-lg bg-input my-2 p-5 hover:bg-slate-300"
                        onClick={() => handleLectureContent(lecture)}
                      >
                        <div className="flex flex-row w-[80%]">
                          <MdEditNote className="md:w-[11%] w-[20%] md:h-[90%] h-[80%] text-white bg-violet" />
                          <p className="mx-[2%] my-[2%] font-poppins font-extralight text-heading md:text-[14px] text-[14px]">
                            {lecture.title}
                          </p>
                        </div>
                      </div>
                    ) : (
                      <div className="flex flex-row justify-between rounded-lg bg-input my-2 p-5 hover:bg-slate-300">
                        <div className="flex flex-row w-[80%]">
                          <MdQuiz className="md:w-[11%] w-[20%] md:h-[90%] h-[80%] text-white bg-violet" />
                          <p className="mx-[2%] my-[2%] font-poppins font-extralight text-heading md:text-[14px] text-[14px]">
                            {lecture.title}
                          </p>
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      ) : (
        <Spinner />
      )}
    </div>
  );
};

export default CourseOverview;
