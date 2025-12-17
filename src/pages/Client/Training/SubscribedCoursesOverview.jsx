import React, { useEffect, useRef, useState } from "react";
import { AiFillPlayCircle } from "react-icons/ai";
import { useNavigate, useParams } from "react-router-dom";
import { useGetCourseByIdQuery } from "../../../features/courses/getCourseByIdApiSLice";
import { MdOutlineDoneAll, MdQuiz, MdEditNote } from "react-icons/md";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import {
  useMarkAsDoneMutation,
  useUpdateCourseProgressMutation,
} from "../../../features/courses/markAsDoneApiSlice";
import ProgressBar from "../../../components/Others/ProgressBar";
import html2pdf from "html2pdf.js";
import { usePostCertificateMutation } from "../../../features/certificate/createCertifcate";
import { RiLockFill } from "react-icons/ri";
import FreemiumPaymentModal from "./components/FreemiumPaymentModal";
import { Modal } from "antd";
import DOMPurify from "dompurify";

const CourseSubscribeOverviewClient = ({ course }) => {
  const { courseId } = useParams();
  const [courses, setCourses] = useState(null);
  const [video, setVideo] = useState(null);
  const [videoShow, setVideoShow] = useState(false);
  const [lectureIndex, setlectureIndex] = useState(null);
  const [isVideoEnded, setIsVideoEnded] = useState(false);
  const [progress, setProgress] = useState(0);
  const [purchasedCourse, setPurchasedCourse] = useState(null);
  const [lectureContent, setLectureContent] = useState(null);
  const [title, setTitle] = useState(null);
  const [paymentModel, setPaymentModel] = useState(false);

  const lectureRef = useRef();

  const videoRef = useRef(null);

  const [postCertificate] = usePostCertificateMutation();

  let certificate = null;

  useEffect(() => {
    setPurchasedCourse(course);
  }, [course]);

  const { data, isLoading, isSuccess, isError, error, refetch } =
    useGetCourseByIdQuery(courseId);

  const [markAsDone] = useMarkAsDoneMutation();

  const [updateCourseProgress] = useUpdateCourseProgressMutation();

  const navigate = useNavigate();

  useEffect(() => {
    if (isVideoEnded) {
      markLectureAsCompleted();
    }
  }, [isVideoEnded]);

  const handleVideoEnded = () => {
    if (videoRef.current) {
      videoRef.current.currentTime = 0;
    }
    setIsVideoEnded(true);
  };

  useEffect(() => {
    if (data) {
      setCourses(data.data);
    }
  }, [data]);

  const handleVideo = (id) => {
    setVideoShow(false);
    setVideo(null);
    setlectureIndex(id);
    setTimeout(() => {
      setVideo(courses.lectures[id].video);
      setVideoShow(true);
      refetch();
    }, 1000);
  };

  const markLectureAsCompleted = async (index) => {
    try {
      setIsVideoEnded(false);
      const body = {
        id: purchasedCourse._id,
        courseId,
        lectureIndex: lectureIndex,
      };
      const courseData = await markAsDone(body).unwrap();
      setPurchasedCourse(courseData.data);
    } catch (error) {
      console.log(error);
    }
  };

  const updateProgress = async (courseProgress) => {
    const body = {
      purchaseId: purchasedCourse.purchaseId,
      courseId,
      courseProgress: courseProgress,
    };
    const courseData = await updateCourseProgress(body).unwrap();
  };

  useEffect(() => {
    if (purchasedCourse !== null) {
      let score = 0;

      purchasedCourse.course.lectures.map((lecture) => {
        if (lecture.status === "completed") {
          score += 1;
        }
      });

      const courseProgress =
        (score / purchasedCourse.course.lectures.length) * 100;
      setProgress(Math.round(courseProgress));
      updateProgress(Math.round(courseProgress));
    }
  }, [purchasedCourse]);

  const handleQuiz = (id, index) => {
    navigate(`/exam/${id}/${index}/${purchasedCourse._id}`);
  };

  const handleCertificate = async () => {
    try {
      const body = {
        courseId: purchasedCourse._id,
        courseName: purchasedCourse.course.courseName,
        certificateDescription: purchasedCourse.course.certificateDescription,
      };
      console.log("purhcase", body);
      const certificateData = await postCertificate(body).unwrap();
      navigate(`/certificate/${certificateData.data.certificateId}`);
    } catch (error) {
      console.log(error);
    }
  };

  const handleLectureContent = (lecture, index) => {
    setlectureIndex(index);
    setLectureContent(null);
    setVideoShow(false);
    setLectureContent(lecture.lectureContent);
    setTitle(lecture.title);
  };

  const handleDownloadPDF = () => {
    markLectureAsCompleted();
    refetch();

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

  const buyFreemiumCourse = () => {
    setPaymentModel(true);
  };

  return (
    <>
      {purchasedCourse !== null ? (
        <div className="w-full overflow-hidden pl-[3%] pt-[2%] pr-[10%] bg-inputBg">
          <div className="flex flex-row flex-wrap justify-between items-center">
            <p className=" font-poppins text-heading font-bold md:text-[30px] text-[17px] leading-10 tracking-wider">
              {purchasedCourse.course.courseName}
            </p>
          </div>
          <div className="flex md:flex-row flex-col justify-between  flex-wrap my-[3%]">
            <div className="md:w-[55%] w-full rounded-lg bg-white">
              {videoShow ? (
                <video
                  preload="auto"
                  controls
                  controlsList="nodownload"
                  width="100%"
                  height="240"
                  ref={videoRef}
                  onEnded={handleVideoEnded}
                >
                  <source src={video} />
                  ;Your browser does not support the video tag.
                </video>
              ) : (
                <>
                  <div
                    className="mt-3 leading-10 font-poppins  text-[14px] px-5 py-3 h-[60vh] overflow-auto font-extralight text-heading"
                    ref={lectureRef}
                    dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(lectureContent) }}
                  ></div>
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
                <span className=" font-poppins font-bold text-violet border-b-violet border-b-2 pb-[1%] leading-8 text-[20px]">
                  About
                </span>
                <p className=" font-poppins mt-5 font-bold text-[20px]">
                  About Course
                </p>

                <div
                  className="mt-3 leading-10 font-poppins  text-[14px] font-extralight text-heading"
                  dangerouslySetInnerHTML={{
                    __html: purchasedCourse.course.description,
                  }}
                ></div>
              </div>
            </div>
            <div className=" md:w-[35%] w-full md:mt-0 mt-4 rounded-lg bg-white h-[55vh] px-[2%] py-[3%] ">
              <div className="flex flex-row justify-between mb-[2%]">
                <p className=" font-poppins font-bold text-heading text-[18px]">
                  Courses
                </p>
                <p className=" font-poppins font-bold text-[18px]">
                  {progress}%
                </p>
              </div>
              <div className="flex flex-row h-2">
                <ProgressBar progress={progress} />
              </div>

              <div className="w-full overflow-y-auto  h-[40vh]">
                {purchasedCourse.course.lectures.map((lecture, index) => {
                  const isLastLecture =
                    index === purchasedCourse.course.lectures.length - 1;
                  const isLocked =
                    isLastLecture &&
                    purchasedCourse.sessionId === null &&
                    purchasedCourse.paymentId === "freemium";
                  return (
                    <>
                      {lecture.lectureType === "lecture" ? (
                        <div
                          className="flex flex-row justify-between rounded-lg bg-input my-2 p-5 hover:bg-slate-300"
                          onClick={() => handleVideo(index)}
                        >
                          <div className="flex flex-row w-[80%] ">
                            <AiFillPlayCircle className="md:w-[11%] w-[20%] md:h-[90%] h-[50%] text-white bg-violet rounded-full md:mt-0 mt-2" />
                            <p className="mx-[2%] my-[2%] font-poppins font-extralight md:text-[16px] text-[14px]">
                              {lecture.title}
                            </p>
                          </div>
                          {lecture.status === "completed" && (
                            <MdOutlineDoneAll className="w-[10%] h-[90%] text-green-500" />
                          )}
                        </div>
                      ) : lecture.lectureType === "textLecture" ? (
                        <div
                          className="flex flex-row justify-between rounded-lg bg-input my-2 p-5 hover:bg-slate-300"
                          onClick={() => handleLectureContent(lecture, index)}
                        >
                          <div className="flex flex-row w-[80%] ">
                            <MdEditNote className="md:w-[11%] w-[20%] md:h-[90%] h-[80%] text-white bg-violet" />
                            <p className="mx-[2%] my-[2%] font-poppins font-extralight text-heading md:text-[14px] text-[14px]">
                              {lecture.title}
                            </p>
                          </div>
                          {lecture.status === "completed" && (
                            <MdOutlineDoneAll className="w-[10%] h-[90%] text-green-500" />
                          )}
                        </div>
                      ) : (
                        <div
                          className={`flex flex-row justify-between rounded-lg bg-input my-2 p-5 hover:bg-slate-300 ${isLocked ? "cursor-not-allowed" : ""
                            }`}
                          onClick={() => {
                            if (!isLocked) {
                              handleQuiz(lecture.quiz, index);
                            } else {
                              buyFreemiumCourse();
                            }
                          }}
                        >
                          <div className="flex flex-row w-[80%]">
                            {isLocked ? (
                              <RiLockFill className="md:w-[11%] w-[20%] md:h-[90%] h-[80%] text-red-500" />
                            ) : (
                              <MdQuiz className="md:w-[11%] w-[20%] md:h-[90%] h-[80%] text-white bg-violet" />
                            )}
                            <p className="mx-[2%] my-[2%] font-poppins font-extralight text-heading md:text-[14 px] text-[14px]">
                              {lecture.title}
                            </p>
                          </div>
                          {lecture.status === "completed" && (
                            <MdOutlineDoneAll className="w-[10%] h-[90%] text-green-500" />
                          )}
                        </div>
                      )}
                    </>
                  );
                })}
              </div>
              {progress === 100 && (
                <button
                  className="w-[100%] bg-violet my-[3%] py-[1%] text-white font-poppins font-bold rounded-md"
                  onClick={handleCertificate}
                >
                  Get certificate
                </button>
              )}
            </div>
            <div dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(certificate) }} />
          </div>
          <Modal
            title=""
            open={paymentModel}
            destroyOnClose={true}
            closable={false}
            footer={null}
            className="bg-input"
          >
            <FreemiumPaymentModal
              courseId={courseId}
              purchaseId={purchasedCourse.purchaseId}
              setPaymentModel={setPaymentModel}
            />
          </Modal>
          <ToastContainer
            position="bottom-center"
            autoClose={5000}
            hideProgressBar={false}
            newestOnTop={false}
            closeOnClick
            rtl={false}
            pauseOnFocusLoss
            draggable
            pauseOnHover
            theme="dark"
          />
        </div>
      ) : null}
    </>
  );
};

export default CourseSubscribeOverviewClient;
