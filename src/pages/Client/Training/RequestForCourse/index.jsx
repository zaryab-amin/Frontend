import React, { useState } from "react";
import "animate.css/animate.min.css";
import { useSpring, animated } from "react-spring";
import { useRequestForCourseMutation } from "../../../../features/courses/requestForCourseApiSlice";
import { selectCurrentUser } from "../../../../features/auth/authSlice";
import { useSelector } from "react-redux";
import ButtonLoader from "../../../../components/Others/ButtonLoader";
import { ToastContainer, toast } from "react-toastify";

const CourseRequestForm = () => {
  const [title, setTitle] = useState("");
  const [duration, setDuration] = useState("");
  const [tableOfContents, setTableOfContents] = useState("");
  const [lectureType, setLectureType] = useState("Choose course type");
  const [howSoon, setHowSoon] = useState("");
  const [priceRange, setPriceRange] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);
  const user = useSelector(selectCurrentUser);

  const [requestForCourse, { isLoading }] = useRequestForCourseMutation();

  const handleSubmit = async (e) => {
    e.preventDefault();

    const body = {
      courseTitle: title,
      duration,
      tableOfContents,
      courseType: lectureType,
      howSoon,
      coursePrice: parseInt(priceRange),
      name: user?.name,
    };

    console.log(body);

    const userData = await requestForCourse(body).unwrap();
    console.log("user------->", userData);
    toast.success(userData.message);
    // Reset form fields
    setTitle("");
    setDuration("");
    setTableOfContents("");
    setLectureType("Choose course type");
    setHowSoon("");
    setPriceRange("");

    // Update state to indicate form submission
    setIsSubmitted(true);
  };

  // Animation spring config
  const spring = useSpring({
    opacity: isSubmitted ? 1 : 0,
    transform: isSubmitted ? "translateY(0)" : "translateY(-20px)",
  });

  return (
    <div className="container mx-auto mt-8 px-4">
      <h1 className="text-2xl font-bold mb-4 text-center">
        Course Request Form
      </h1>
      <form onSubmit={handleSubmit} className="max-w-md mx-auto">
        <div className="mb-4">
          <label htmlFor="title" className="block text-black font-medium mb-2">
            Title for Course
          </label>
          <input
            type="text"
            id="title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full border-gray-300 border rounded px-4 py-2 text-black"
            required
          />
        </div>
        <div className="mb-4">
          <label
            htmlFor="duration"
            className="block text-black font-medium mb-2"
          >
            Expected Duration
          </label>
          <input
            type="text"
            id="duration"
            value={duration}
            onChange={(e) => setDuration(e.target.value)}
            className="w-full border-gray-300 border rounded px-4 py-2 text-black"
            required
          />
        </div>
        <div className="mb-4">
          <label
            htmlFor="tableOfContents"
            className="block text-black font-medium mb-2"
          >
            Table of Contents
          </label>
          <textarea
            id="tableOfContents"
            value={tableOfContents}
            onChange={(e) => setTableOfContents(e.target.value)}
            className="w-full border-gray-300 border rounded px-4 py-2 text-black"
            required
          />
        </div>
        <div className="mb-4">
          <label
            htmlFor="courseType"
            className="block text-black font-medium mb-2"
          >
            Course type
          </label>
          <select
            id="courseType"
            value={lectureType}
            onChange={(e) => setLectureType(e.target.value)}
            className="w-full border-gray-300 border rounded px-4 py-2 text-black"
            required
          >
            <option disabled>Choose course types</option>
            <option value="video">Videos</option>
            <option value="textLecture">Text Lectures</option>
            <option value="quiz">Quizzes</option>
          </select>
        </div>
        <div className="mb-4">
          <label
            htmlFor="howSoon"
            className="block text-black font-medium mb-2"
          >
            How Soon
          </label>
          <input
            type="text"
            id="howSoon"
            value={howSoon}
            onChange={(e) => setHowSoon(e.target.value)}
            className="w-full border-gray-300 border rounded px-4 py-2 text-black"
            required
          />
        </div>
        <div className="mb-4">
          <label
            htmlFor="priceRange"
            className="block text-black font-medium mb-2"
          >
            Price Range
          </label>
          <input
            type="number"
            id="priceRange"
            value={priceRange}
            onChange={(e) => setPriceRange(e.target.value)}
            className="w-full border-gray-300 border rounded px-4 py-2 text-black"
            required
          />
        </div>
        <button
          type="submit"
          className="w-[100%] bg-violet py-[3%] rounded-md text-white hover:bg-purple-700 hover:text-gray transition-colors duration-300 flex items-center justify-center animate__animated animate__bounce"
        >
          {isLoading ? (
            <ButtonLoader />
          ) : (
            <p className="text-[20px] font-medium">Submit</p>
          )}
        </button>
      </form>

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
  );
};

export default CourseRequestForm;
