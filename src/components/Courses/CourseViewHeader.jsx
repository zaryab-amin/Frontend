import {
  IconGraph,
  IconVideo,
  IconUsers,
  IconArrowsMaximize,
  IconRefresh,
  IconClipboardText,
} from "@tabler/icons-react";
import avatar from "../../assets/course.jpeg";

function CourseViewHeader({ course }) {
  const difficultyLevelText = {
    beginner: "Beginner",
    intermediate: "Intermediate",
    advanced: "Advanced",
  };

  return (
    <div className="flex items-center justify-between   p-4 rounded-lg w-full">
      <div className="flex items-start w-full">
        <div className="w-full">
          <div className="flex flex-col  lg:flex-row justify-between w-full ">
            <h1 className=" text-[19px] xl:text-[24px] font-[600] text-white mb-2 leading-6 lg:leading-9">
              {course?.courseName}
            </h1>
            {/* <div className="flex space-x-2">
              <button className="p-2 bg-white hover:bg-gray-300 rounded-xl">
                <IconRefresh size={20} />
              </button>
              <button className="p-2 bg-white hover:bg-gray-300 rounded-xl">
                <IconArrowsMaximize size={20} />
              </button>
            </div> */}
          </div>
          <div className="flex flex-col lg:flex-row lg:items-center space-y-4 lg:space-x-4 text-gray-500 mt-4 lg:mt-0 ">
            <div className="flex flex-row space-x-0">
              <img
                src={avatar}
                alt="Instructor Avatar"
                className="w-32 lg:w-10 h-16 lg:h-10 rounded-md mr-4"
              />
              <div>
                <span className="text-[18px] lg:text-[14px] font-semibold text-gray-300 leading-6">
                  {course?.created_by?.name}
                </span>{" "}
                <br />
                <span className="text-xs text-gray-400">Backend Developer</span>
              </div>
            </div>

            <div className="border-l lg:pl-4 text-gray-400">
              <IconGraph size={18} className="inline mr-1 !text-[var(--primaryBlue)]" />
              {difficultyLevelText[course?.difficultyLevel] || "Beginner"}
            </div>
            <div className="border-l lg:pl-4 text-gray-400">
              <IconClipboardText
                size={18}
                className="inline mr-1 !text-[var(--primaryBlue)]"
              />
              {course?.lectures?.length} lectures
            </div>
            {/* <div className="border-l lg:pl-4 text-primaryText">
              <IconUsers size={18} className="inline mr-1 text-primary" />
              15k Students
            </div> */}
          </div>
        </div>
      </div>
    </div>
  );
}

export default CourseViewHeader;
