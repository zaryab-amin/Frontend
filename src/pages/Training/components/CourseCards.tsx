import React, { useEffect, useState } from "react";
import { Dropdown, Switch } from "antd";
import Cards from "../../../assets/assets/cardImage.png";
import { BsThreeDots, BsBookFill } from "react-icons/bs";
import { useChangeCoursePrivacyMutation } from "../../../features/courses/changeCoursePrivacyApiSlice";

interface CourseCardsProps {
  type: string;
  course: {
    courseId: string;
    _id: string;
    courseImage?: string;
    courseName: string;
    lectures: number;
    coursePrice: number;
  };
  setCourseId: (id: string | null) => void;
  setCourseObjectId: (id: string | null) => void;
  courseMenu: React.ReactElement;
}

interface UserData {
  user: {
    organization: string | null;
  };
}

const CourseCards: React.FC<CourseCardsProps> = ({
  type,
  course,
  setCourseId,
  setCourseObjectId,
  courseMenu,
}) => {
  const [id, setId] = useState<string | null>(null);
  const [objectId, setObjectId] = useState<string | null>(null);
  const [visibility, setVisibility] = useState<"public" | "private">("public");

  const [changeCoursePrivacy, { isLoading }] = useChangeCoursePrivacyMutation();

  const getUserData = (): UserData | null => {
    const userDataString = localStorage.getItem("user");
    if (!userDataString) return null;
    try {
      return JSON.parse(userDataString) as UserData;
    } catch {
      return null;
    }
  };

  const userData = getUserData();

  const handleSwitchToggle = async () => {
    const newVisibility = visibility === "public" ? "private" : "public";
    setVisibility(newVisibility);
    const body = {
      courseId: course.courseId,
      status: newVisibility,
    };
    try {
      await changeCoursePrivacy(body).unwrap();
    } catch (error) {
      // Error handling - could add toast notification here
    }
  };

  useEffect(() => {
    if (type === "course") {
      setId(course.courseId);
      setObjectId(course._id);
    } else {
      setId(course?.courseId || null);
    }
  }, [course, type]);

  return (
    <div
      className="flex flex-col rounded-md bg-white md:pt-[2%] pt-[4%] pb-[1%] md:px-[2%] px-[4%] sm:w-full md:w-[48%] lg:w-[48%] xl:w-[31%] mx-[1%] md:mb-[2%] mb-[5%] shadow-custom"
      onClick={() => {
        setCourseId(id);
        setCourseObjectId(objectId);
      }}
    >
      <div className=" rounded-lg    border-[2px] border-lightGray">
        <img
          src={type === "course" ? course?.courseImage : Cards}
          className="w-full h-[20vh] rounded-lg object-cover border-[2px] border-lightGray"
          alt={course.courseName}
        />
      </div>

      <div className="">
        <div className="flex flex-row justify-between mt-[8%] pr-[3%] h-[5vh]">
          <p className=" font-poppins md:text-[16px] text-[14px] font-bold text-heading ">
            {course.courseName}
          </p>

          <Dropdown
            overlay={courseMenu}
            trigger={["click"]}
            placement="bottomRight"
            arrow
          >
            <BsThreeDots className="w-[10%] h-[40%] cursor-pointer" />
          </Dropdown>
        </div>

        {userData?.user.organization !== null && (
          <Switch
            checked={visibility === "private"}
            onChange={handleSwitchToggle}
            checkedChildren={visibility}
            unCheckedChildren={visibility}
            className={
              visibility === "private" ? "switch-private" : "switch-public"
            }
            disabled={isLoading}
          />
        )}

        <div className="flex flex-row justify-between mt-[10%] pr-[3%]">
          <div className="w-[60%] flex flex-row">
            <BsBookFill className="w-[8%] text-violet mx-[2%] my-[1%]  h-[70%]" />
            <p className=" font-poppins md:text-[16px] text-[15px] font-normal text-cardText">
              {course.lectures} Lectures
            </p>
          </div>
          <div className="w-[50%] flex justify-end">
            <p className=" font-poppins font-bold md:text-[20px] text-[18px] text-violet">
              ${course.coursePrice}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CourseCards;


