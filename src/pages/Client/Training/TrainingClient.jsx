import React, { useEffect, useState } from "react";

import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import CourseCardClient from "./components/CourseCardClient";
import { selectCurrentUser } from "../../../features/auth/authSlice";
import {
  useGetAllCoursesQuery,
  useGetCourseInvitesByUserQuery,
} from "../../../features/courses/getAllQuizApiSlcie";
import { useGetPurchasedCoursesQuery } from "../../../features/purchase/getPurchasedCourses";
import SubscribedCourseCard from "./components/SubscribedCoursesCard";
import Spinner from "../../../components/Others/Spinner";
import Empty from "../../../assets/assets/empty-box.png";
import CourseInviteCard from "./components/CourseInviteCard";

const TrainingClient = ({ setCourse }) => {
  const [buttonStatus, setButtonStatus] = useState("subscribed");
  const [courses, setCourses] = useState([]);
  const [subscribedCourses, setSubscribedCourses] = useState([]);
  const { data, isSuccess, isError, error } = useGetAllCoursesQuery();
  const { data: purchasedCourses } = useGetPurchasedCoursesQuery();
  const { data: iniviteCourses } = useGetCourseInvitesByUserQuery();
  const navigate = useNavigate();

  const user = useSelector(selectCurrentUser);

  useEffect(() => {
    if (data) {
      setCourses(data.data);
    }
  }, [data]);

  useEffect(() => {
    if (purchasedCourses) {
      setSubscribedCourses(purchasedCourses.data);
    }
  }, [purchasedCourses]);

  const handleCourse = (course) => {
    navigate(`/training/overview/${course.courseId}`);
  };

  const handleSubscribeCourse = (course) => {
    setCourse(course);
    navigate(`/training/subscribeCourse-overview/${course.course.courseId}`);
  };

  return (
    <div className="w-full h-full overflow-hidden md:pl-[3%] pl-[5%] md:pt-[2%] pt-[10%] pr-[10%] bg-inputBg">
      <div className="flex flex-col justify-between  pb-[2%] w-full">
        <h2 className="text-heading sm:text-[14px] md:text-[16px]  font-medium leading-7 tracking-wider font-poppins">
          Hi {user.name},
        </h2>
        <p className="font-bold font-poppins sm:text-[22px] md:text-[25px] text-heading my-[1%]">
          Welcome Back !
        </p>
      </div>
      <div className="border-t-[1px] w-full sm:my-[5%] md:my-[3%] border-lightGray" />
      <div className="flex flex-wrap flex-row justify-start">
        <button
          className={`sm:w-[45%] md:w-[20%] lg:w-[15%] xl:w-[12%] text-menu py-[1%] pr-[1%] pl-[0.5%] rounded-lg hover:bg-violet hover:text-white ${
            buttonStatus === "subscribed"
              ? "bg-violet text-white"
              : "bg-toggleButton text-cardText"
          } mx-[0.5%] font-medium`}
          onClick={() => setButtonStatus("subscribed")}
        >
          Subscribed
        </button>
        <button
          className={`sm:w-[45%] md:w-[20%] lg:w-[15%] xl:w-[12%] text-menu py-[1%] pr-[1%] pl-[0.5%] rounded-lg hover:bg-violet hover:text-white ${
            buttonStatus === "all"
              ? "bg-violet text-white"
              : "bg-toggleButton text-cardText"
          } mr-[0.5%] font-medium`}
          onClick={() => setButtonStatus("all")}
        >
          All Courses
        </button>
        <button
          className={`sm:w-[45%] md:w-[20%] lg:w-[15%] xl:w-[12%] text-menu py-[1%] pr-[1%] pl-[0.5%] rounded-lg hover:bg-violet hover:text-white ${
            buttonStatus === "invitation"
              ? "bg-violet text-white"
              : "bg-toggleButton text-cardText"
          } mx-[0.5%] font-medium`}
          onClick={() => setButtonStatus("invitation")}
        >
          Invited Courses
        </button>
      </div>

      {isSuccess ? (
        <>
          {buttonStatus === "all" ? (
            <>
              {courses.length === 0 ? (
                <div className="w-full flex flex-row my-[2%]">
                  <p>No Course Available</p>
                </div>
              ) : (
                <div>
                  <p className="font-bold font-poppins md:text-[18px] text-[22px] md:my-[2%] my-[10%]">
                    Available Courses
                  </p>
                  <div className="flex md:flex-row flex-col flex-wrap justify-left my-[3%] w-full">
                    {courses.map((course) => (
                      <CourseCardClient
                        course={course}
                        setCourse={setCourse}
                        handleCourse={handleCourse}
                      />
                    ))}
                  </div>
                </div>
              )}
            </>
          ) : buttonStatus === "invitation" ? (
            <div>
              <p className="font-bold font-poppins md:text-[18px] text-[22px] md:my-[2%] my-[10%]">
                Invited Courses
              </p>
              <div className="flex md:flex-row flex-col flex-wrap justify-left my-[3%] w-full">
                {iniviteCourses.map((invite) => (
                  <CourseInviteCard
                    invite={invite}
                    setCourse={setCourse}
                    handleCourse={handleCourse}
                  />
                ))}
              </div>
            </div>
          ) : (
            <>
              {subscribedCourses.length === 0 ? (
                <div className="flex justify-center">
                  <img src={Empty} />
                </div>
              ) : (
                <div>
                  <p className="font-bold font-poppins md:text-[18px] text-[22px] md:my-[2%] my-[10%]">
                    Purchased Courses
                  </p>
                  <div className="flex md:flex-row flex-col flex-wrap justify-left my-[3%] w-full">
                    {subscribedCourses.map((course) => (
                      <SubscribedCourseCard
                        id={course}
                        course={course.course}
                        handleCourse={handleSubscribeCourse}
                      />
                    ))}
                  </div>
                </div>
              )}
            </>
          )}
        </>
      ) : (
        <Spinner />
      )}
    </div>
  );
};

export default TrainingClient;
