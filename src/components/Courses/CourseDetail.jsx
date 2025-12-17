import { IconCheck } from "@tabler/icons-react";
import DOMPurify from "dompurify";
// import { useState } from "react";

function CourseDetails({ learnItems, description }) {
  // const [showMore, setShowMore] = useState(false);

  // const toggleShowMore = () => {
  //   setShowMore(!showMore);
  // };

  return (
    <div className="p-6 rounded-lg">
      <div className="mb-6">
        <h2 className="text-lg font-bold !text-[var(--primaryBlue)] mb-4">What you&#39;ll learn</h2>
        <div className="grid grid-cols-2 gap-x-8 text-sm text-gray-700">
          <ul className="space-y-2">
            {learnItems.map((column, colIndex) => (
              <li key={colIndex} className="flex items-center">
                <IconCheck size={20} className="!text-[var(--primaryBlue)] mr-2" />
                <p className="text-[14px] text-gray-300 mb-2 leading-6">{column}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div>
        <h2 className="text-lg font-bold !text-[var(--primaryBlue)] mb-2">Description</h2>
        <p className="text-[14px] text-gray-300 mb-2 leading-6" dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(description) }} />
        {/* <button
          className="text-sm text-blue-600 font-semibold hover:underline"
          onClick={toggleShowMore}
        >
          {showMore ? "Show less" : "Show more"}
        </button> */}
      </div>
    </div >
  );
}

export default CourseDetails;
