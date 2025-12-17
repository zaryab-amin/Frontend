import React, { useEffect, useState } from "react";
import TopBar from "../../../components/TopBar";
import Sidebar from "../../../components/Sidebar";
import Code from "../../../assets/assets/code.jpg";
import { AiFillPlayCircle } from "react-icons/ai";
import { useParams } from "react-router-dom";
import { useGetCourseByIdQuery } from "../../../features/courses/getCourseByIdApiSLice";
import { useSubscribeCourseMutation } from "../../../features/courses/subscribeCourseApiSlice";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { Modal } from "antd";
import PaymentModal from "./components/PaymentModal";
import Spinner from "../../../components/Others/Spinner";
import DOMPurify from "dompurify";

const CourseOverviewClient = () => {
  const { courseId } = useParams();
  const [courses, setCourses] = useState(null);
  const [video, setVideo] = useState(null);
  const [videoShow, setVideoShow] = useState(false);
  const [paymentModel, setPaymentModel] = useState(false);

  const { data, isLoading, isSuccess, isError, error } =
    useGetCourseByIdQuery(courseId);

  useEffect(() => {
    if (data) {
      setCourses(data.data);
      setVideoShow(true);
      // setVideo(
      //   `https://server.prescientacademy.com${data.data.lectures[0].video}`
      // );
    }
  }, [data]);

  const handleVideo = (id) => {
    setVideoShow(false);
    setVideo(null);
    setTimeout(() => {
      setVideo(
        `https://server.prescientacademy.com${courses.lectures[id].video}`
      );
      setVideoShow(true);
    }, 1000);
  };

  const handleSubscribe = async () => {
    try {
      setPaymentModel(true);
      // const body = {
      //   courseId,
      // };
      // const courseData = await subscribeCourse(body).unwrap();
      // toast.success(courseData.message);
    } catch (error) {
      toast.error(error.data.message);
    }
  };
  return (
    <div className="w-full h-screen overflow-hidden pl-[3%] pt-[4%] pr-[10%] bg-inputBg ">
      {courses !== null ? (
        <div>
          <div className="flex flex-row flex-wrap justify-between items-center">
            <p className=" font-poppins text-heading font-bold md:text-[30px] text-[17px] leading-10 tracking-wider">
              {courses.courseName}
            </p>
            <button
              className=" bg-violet px-2 py-1 md:w-[10%] w-[70%] md:my-0 my-5 rounded-md text-white text-[18px] font-poppins font-medium"
              onClick={handleSubscribe}
            >
              Buy Course
            </button>
          </div>
          <div className="flex flex-row justify-between  flex-wrap my-[3%]">
            <div className=" md:w-[80%] w-full rounded-lg bg-white">
              {/* {videoShow && (
                <video
                  preload="auto"
                  controls
                  controlsList="nodownload"
                  width="100%"
                  height="240"
                >
                  <source src={video} />
                  ;Your browser does not support the video tag.
                </video>
              )} */}
              <img
                src={courses?.courseImage}
                className="rounded-lg w-full max-h-[400px] object-cover"
                alt="Course"
              />
              <div className="px-[3%] py-[5%] overflow-auto">
                <span className=" font-poppins font-bold text-violet border-b-violet border-b-2 pb-[1%] leading-8 text-[20px]">
                  About
                </span>
                <p className=" font-poppins mt-5 font-bold text-[20px]">
                  About Course
                </p>

                <div
                  className="mt-3 leading-10 font-poppins  text-[14px] font-extralight text-heading"
                  dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(courses?.description) }}
                ></div>
              </div>
            </div>
          </div>
          <Modal
            title=""
            open={paymentModel}
            destroyOnClose={true}
            closable={false}
            footer={null}
            className="bg-input custom-modal"
          >
            <PaymentModal
              courseId={courseId}
              course={courses}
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
      ) : (
        <Spinner />
      )}
    </div>
  );
};

export default CourseOverviewClient;
