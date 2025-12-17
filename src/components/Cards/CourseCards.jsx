import {
  Badge,
  Box,
  Card,
  Divider,
  Flex,
  Group,
  Image,
  Text,
} from "@mantine/core";
import IconDifficultyBeginner from "../../assets/CourseIcons/DifficultyBeginner.png";
import IconDifficultyIntermediate from "../../assets/CourseIcons/DifficultyIntermediate.png";
import IconDifficultyAdvanced from "../../assets/CourseIcons/DifficultyAdvanced.png";
import { useNavigate } from "react-router-dom";
import DOMPurify from "dompurify";
import { IconArrowNarrowRight, IconCircleCheckFilled } from "@tabler/icons-react";
import { getRandomPlaceholderImage } from "../../utils/randomPlaceholderImage";

// const CourseCards = ({ image, title, description, ind }) => {
const CourseCards = ({ course, courseType }) => {
  const navigate = useNavigate();

  const difficultyIconMapping = {
    beginner: IconDifficultyBeginner,
    intermediate: IconDifficultyIntermediate,
    advanced: IconDifficultyAdvanced,
  };

  const navigateToCourseDetail = () => {
  // Agar course FREE hai → direct content dikhao (kyunki free hai, enroll ki zarurat nahi)
  if (course?.courseType === "free") {
    navigate(`/course/${course._id}/module?status=purchased`);
    return;
  }

  // Agar PREMIUM hai aur user ne abhi tak nahi kharida → overview dikhao
  if (course?.courseType === "premium") {
    navigate(`/course/${course._id}/overview`, { state: { status: "premium" } });
    return;
  }

  // Baaki sab cases (invited, etc.) ke liye bhi overview
  navigate(`/course/${course._id}/overview`, { state: { status: courseType || "premium" } });
};
  const stripHtmlAndLimit = (html, limit = 150) => {
  const temp = document.createElement("div");
  temp.innerHTML = html;
  const text = temp.textContent || temp.innerText || "";
  return text.length > limit ? text.substring(0, limit) + "..." : text;
};


  const placeholderObj = getRandomPlaceholderImage();

    
  return (
    <div
                key={course?._id}
                onClick={navigateToCourseDetail}
                className="rounded-[32px] bg-[#111214] border border-white/5 p-6 
                shadow-[inset_0_0_40px_rgba(255,255,255,0.04)]
                hover:shadow-[0_0_50px_rgba(255,255,255,0.06)] 
                transition duration-300 flex flex-col"
              >
                {/* IMAGE */}
                <div className="w-full rounded-xl overflow-hidden border border-white/10 shadow-[0_5px_20px_rgba(0,0,0,0.3)] mb-4">
                  <Image
                    src={course?.courseImage}
                    fallbackSrc={placeholderObj.image}
                    alt={"Course background image"}
                    className="w-full h-[180px] object-cover"
                  />
                </div>
    
                {/* TITLE */}
                <h2 className="text-white text-xl font-semibold mb-2">{course?.courseName}</h2>
    
                {/* DESCRIPTION */}
                <p className="text-gray-400 text-sm leading-relaxed mb-4">
  {stripHtmlAndLimit(course?.description, 150)}
</p>

    
                {/* BUTTON */}
                <button
                  className="mt-auto flex w-fit items-center gap-2 px-6 py-2 rounded-full 
                  bg-white/10 hover:bg-white/20 text-white text-sm transition"
                >
                  View <IconArrowNarrowRight size={16} />
                </button>
              </div>

    // <div
    //             key={ind}
    //             className="rounded-[32px] bg-[#111214] border border-white/5 p-6 
    //             shadow-[inset_0_0_40px_rgba(255,255,255,0.04)]
    //             hover:shadow-[0_0_50px_rgba(255,255,255,0.06)] 
    //             transition duration-300 flex flex-col"
    //           >
    //             {/* IMAGE */}
    //             <div className="w-full rounded-xl overflow-hidden border border-white/10 shadow-[0_5px_20px_rgba(0,0,0,0.3)] mb-4">
    //               <img
    //                 src={image}
    //                 alt={title}
    //                 className="w-full h-[180px] object-cover"
    //               />
    //             </div>
    
    //             {/* TITLE */}
    //             <h2 className="text-white text-xl font-semibold mb-2">{title}</h2>
    
    //             {/* DESCRIPTION */}
    //             <p className="text-gray-400 text-sm leading-relaxed mb-4">
    //               {description}
    //             </p>
    
    //             {/* BUTTON */}
    //             <button
    //               className="mt-auto flex w-fit items-center gap-2 px-6 py-2 rounded-full 
    //               bg-white/10 hover:bg-white/20 text-white text-sm transition"
    //             >
    //               View <IconArrowNarrowRight size={16} />
    //             </button>
    //           </div>

  );
};

export default CourseCards;
