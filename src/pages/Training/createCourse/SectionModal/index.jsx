import React, { useEffect, useState } from "react";
import { useGetPublishQuizesByUserQuery } from "../../../../features/quizes/getPublishQuizByUser";
import Editor from "../../../../components/TextEditor";
import { useGenerateLectureByAIMutation } from "../../../../features/courses/postCourses";
import Spinner from "../../../../components/Others/Spinner";
import ButtonLoader from "../../../../components/Others/ButtonLoader";
import axios from "axios";
import { API_URL } from "../../../../config/api";
import { Spin } from "antd";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Select from "react-select";

const Tab = ({ label, activeTab, onClick }) => {
  const isActive = activeTab === label;

  return (
    <button
      className={`${isActive ? "bg-blue-500 text-white" : "bg-gray-200 text-gray-800"
        } px-4 py-2 rounded-t-lg`}
      onClick={() => onClick(label)}
    >
      {label}
    </button>
  );
};

const TabContent = ({ children }) => <div className="">{children}</div>;

const SectionModal = ({
  setSectionModal,
  handleAddSection,
  courseType,
  sectionData,
  setSectionData,
  sections,
  handleAILecture,
  ...rest
}) => {
  const [lectureName, setLectureName] = useState("");
  const [videos, setVideos] = useState(null);
  const [sectionType, setSectionType] = useState("textLecture");
  const [quizes, setQuizes] = useState([]);
  const [quizId, setQuizId] = useState(null);
  const [lectureContent, setLectureContent] = useState(null);
  const [sectionIndex, setSectionIndex] = useState(0);
  const [activeTab, setActiveTab] = useState("Manual Course");
  const [chatMessages, setChatMessages] = useState([]);
  const [inputMessage, setInputMessage] = useState("");
  const [videoLoading, setVideoLoading] = useState(false);

  const prompts = [
    {
      label: `Suggest different content formats that can be used to present the following topics in the course ‘[input course name]’:
  [input topics]. These learning objectives: [learning objectives]. This is the course outline: [course outline].`,
      value: "prompt1",
    },
    {
      label:
        "Suggest some bonus materials that can be included in the course bundle ‘[input bundle name]’ which contains the following courses: [input list of courses].",
      value: "prompt2",
    },
    {
      label:
        "Provide suggestions for localizing the following course content for the [input target region/culture/language]: [input course content]. Please translate this course lesson transcript into [language]. Here is the course lesson transcript: [transcript or text]",
      value: "prompt3",
    },
    {
      label:
        "Provide suggestions for making the following course content more accessible: [input course content]. Optional Modifiers I would like to make it more accessible to the following learning barrier: [learning barrier] I would like to make it more accessible to the following learning style: [learning style]",
      value: "prompt4",
    },
    {
      label:
        "Based on the latest trends and developments in [input course subject], what topics in my course outline should I update or add: [input course outline].",
      value: "prompt5",
    },
    {
      label:
        "Analyze the performance of the course ‘[input course name]’ based on the following data and suggest tactics to improve those metrics. Use OKRs. [Data Type]: [input course performance data]. Modifiers to include: Here are some data points that I’m interested in understanding: Course Completion Rates: [completion rates] Assessment scores: [assessment scores] Learner Engagement Metrics: [engagement rate] Course Progression and Drop-off Points, using – Lesson plan: [lesson plan], and Progression/Dropoff Points: [Progression/dropoff points]",
      value: "prompt6",
    },
    {
      label:
        "ChatGPT, I’d like to create some discussion topics for each lesson in my course. Here are the lesson titles and their brief descriptions: Lesson Title: [Lesson Title 1], Lesson Description: [Lesson Description 1], Lesson Title: [Lesson Title 2], Lesson Description: [Lesson Description 2], Can you help generate two engaging discussion topics for each lesson?",
      value: "prompt7",
    },
  ];

  const handleSelectChange = (selectedOption) => {
    setInputMessage(selectedOption.label);
  };

  useEffect(() => {
    console.log(sectionData);
    console.log(sections);
    if (sectionData) {
      console.log(sections.length + 1);
      setSectionIndex(sections.length + 1);
    } else {
      setSectionIndex(sections.length + 1);
    }
  }, [sections]);

  const [generateLectureByAI, { isLoading }] = useGenerateLectureByAIMutation();

  const { data, isSuccess, isError, error, refetch } =
    useGetPublishQuizesByUserQuery();

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(quizId);
    const body = {
      sectionIndex: sectionIndex,
      lectureType: sectionType,
      title: lectureName,
      video: videos,
      quiz: quizId,
      lectureContent,
    };
    console.log(body);
    handleAddSection(body);
    setLectureName("");
    setLectureContent(null);
    setVideos(null);
    setQuizId(null);
    setSectionModal(false);
  };

  const handleTabClick = (tabLabel) => {
    if (tabLabel === "Course By AI") {
      setSectionType("textLecture");
    }
    setActiveTab(tabLabel);
    setLectureContent(null);
  };

  useEffect(() => {
    if (data) {
      setQuizes(data.data);
    }
  }, [data]);

  useEffect(() => {
    if (sectionData) {
      console.log(sectionData);
      setSectionType(sectionData.lectureType);
      setLectureName(sectionData.title);
      setLectureContent(sectionData.lectureContent);
      setSectionIndex(sectionData.sectionIndex);
    }
  }, [sectionData]);

  const handleCancel = (e) => {
    e.preventDefault();
    setSectionData(null);
    setSectionModal(false);
  };

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (inputMessage.trim() === "") return;

    setChatMessages([...chatMessages, { text: inputMessage, fromUser: true }]);
    //setLoading(true); // Show loading indicator

    const body = {
      lectureDescription: inputMessage,
    };
    const sectionBody = {
      sectionIndex: sectionIndex,
      lectureType: sectionType,
      title: lectureName,
      video: videos,
      quizId: quizId,
    };
    setSectionIndex(0);
    handleAILecture(body, sectionBody);
    setInputMessage("");
    setLectureName("");
    setLectureContent(null);
    setVideos(null);
    setQuizId(null);
    setSectionModal(false);
  };

  const handleVideoUpload = async (event) => {
    const file = event.target.files[0];
    setVideoLoading(true);

    const formData = new FormData();
    formData.append("courseImage", file);
    formData.append("folderName", "course-videos");
    const res = await axios
      .post(`${API_URL}/s3/upload`, formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      })
      .then((response) => {
        console.log("videos------------>", response);
        setVideos(response.data.key);
        setVideoLoading(false);
      })
      .catch((error) => {
        toast.error(error.response.data.message);
        setVideoLoading(false);
      });
  };

  return (
    <div>
      <div className="rounded md:px-8 px-1 w-full   pt-6 md:pb-8 pb-20  mb-4">
        <div className="flex flex-row justify-between items-center">
          <p className="font-poppins font-bold sm:text-[13px] md:text-[25px] ">
            Add Sections
          </p>

          <div className="flex flex-row justify-end w-[60%]">
            <button
              className="sm:w-[50%] md:[30%] text-center border-[1px] py-[1.5%] rounded-md text-red border-red"
              onClick={handleCancel}
            >
              Cancel
            </button>
            <button
              className="sm:w-[50%] md:w-[30%] text-center text-white py-[1.5%] mx-[2%] rounded-md bg-violet"
              onClick={handleSubmit}
            >
              Save
            </button>
          </div>
        </div>
        <Spin spinning={videoLoading} delay={100} size="large">
          <div className="container mx-auto mt-8">
            <div className="flex space-x-4">
              <Tab
                label="Manual Course"
                activeTab={activeTab}
                onClick={handleTabClick}
              />
              <Tab
                label="Course By AI"
                activeTab={activeTab}
                onClick={handleTabClick}
              />
            </div>
            <div className="mt-4">
              {activeTab === "Manual Course" && (
                <TabContent>
                  {courseType === "premium" ? (
                    <div className="my-[5%]">
                      <p className="block text-cardText sm:text-[13px] md:text-[15px] text-heading font-medium py-2  mb-2 md:w-[20%] w-[40%]">
                        Section Type{" "}
                      </p>
                      <div className="relative">
                        <select
                          className="appearance-none bg-white h-[42px] border-[1px] border-lightGray text-black text-sm rounded-md focus:ring-blue-500 focus:border-blue-500 block w-full py-3 pr-8 pl-4 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-black dark:focus:ring-blue-500 dark:focus:border-blue-500"
                          value={sectionType}
                          onChange={(e) => setSectionType(e.target.value)}
                        >
                          <option selected disabled hidden>
                            Choose section type
                          </option>
                          <option value="lecture" className="text-black">
                            Video Lecture
                          </option>
                          <option value="textLecture" className="text-black">
                            Text Lecture
                          </option>
                          <option value="quiz" className="text-black">
                            Quiz
                          </option>
                        </select>
                        <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-700">
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="16"
                            height="16"
                            fill="currentColor"
                            className="bi bi-chevron-down"
                            viewBox="0 0 16 16"
                          >
                            {" "}
                            <path
                              fillRule="evenodd"
                              d="M1.646 4.646a.5.5 0 0 1 .708 0L8 10.293l5.646-5.647a.5.5 0 0 1 .708.708l-6 6a.5.5 0 0 1-.708 0l-6-6a.5.5 0 0 1 0-.708z"
                            />{" "}
                          </svg>
                        </div>
                      </div>
                    </div>
                  ) : courseType === "freemium" ? (
                    <div className="my-[5%]">
                      <p className="block sm:text-[13px] md:text-[15px] text-heading font-medium py-2  mb-2 w-[20%]">
                        Course Type{" "}
                      </p>
                      <select
                        className="bg-gray-50 border border-gray-300 text-black text-sm rounded-md focus:ring-blue-500 focus:border-blue-500 block md:w-[100%] w-full md:py-3 py-3 px-3 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-black dark:focus:ring-blue-500 dark:focus:border-blue-500"
                        onChange={(e) => setSectionType(e.target.value)}
                      >
                        <option selected>Choose section type</option>
                        <option value="textLecture" className="text-black">
                          Text Lecture
                        </option>
                        <option value="quiz" className="text-black">
                          Quiz
                        </option>
                      </select>
                    </div>
                  ) : null}
                </TabContent>
              )}
              {activeTab === "Course By AI" && (
                <TabContent>
                  {/* <div className="my-[5%]">
                  <p className="block sm:text-[13px] md:text-[15px] text-heading font-medium py-2  mb-2 w-[100%]">
                    Section Description{" "}
                  </p>
                  <select
                    className="bg-gray-50 border border-gray-300 text-black text-sm rounded-md focus:ring-blue-500 focus:border-blue-500 block md:w-[100%] w-full md:py-3 py-3 px-3 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-black dark:focus:ring-blue-500 dark:focus:border-blue-500"
                    onChange={(e) => setSectionType(e.target.value)}
                  >
                    <option selected>Choose Section Description</option>
                    <option value="textLecture" className="text-black">
                      Course outlining
                    </option>
                    <option value="quiz" className="text-black">
                      Quiz
                    </option>
                  </select>
                </div> */}
                  <label
                    htmlFor="name"
                    className="block sm:text-[13px] md:text-[15px] text-heading font-medium mb-2"
                  >
                    Give some brief explanation for lecture?
                  </label>
                  <div className="flex flex-col items-center space-y-4 mb-4">
                    <Select
                      options={prompts}
                      allowDeselect={false}
                      onChange={handleSelectChange}
                      isSearchable={true}
                      placeholder="Select a prompt"
                      className=" appearance-none  h-[42px] border-lightGray rounded-md w-full py-2  text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                      styles={{
                        menu: (provided) => ({
                          ...provided,
                          zIndex: 9999,
                        }),
                      }}
                    />

                    <input
                      type="text"
                      name="message"
                      required
                      id="message"
                      className=" appearance-none border-[1px] h-[42px] border-lightGray rounded-md w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                      value={inputMessage}
                      onChange={(e) => setInputMessage(e.target.value)}
                      placeholder="Write lecture Description here"
                    />
                  </div>
                  <div className="flex justify-end">
                    <button
                      onClick={handleSendMessage}
                      className="sm:w-[50%] md:w-[30%] text-center flex items-center justify-center text-white py-[1.5%] mx-[2%] rounded-md bg-violet"
                    >
                      {isLoading ? (
                        <ButtonLoader />
                      ) : (
                        <p className="text-[15px]  font-poppins font-semibold">
                          Generate Lecture
                        </p>
                      )}
                    </button>
                  </div>
                </TabContent>
              )}
            </div>
          </div>

          <div className="my-4">
            <label
              htmlFor="name"
              className="block sm:text-[13px] md:text-[15px] text-heading font-medium mb-2"
            >
              Section Title
            </label>
            <input
              type="text"
              name="name"
              required
              id="name"
              value={lectureName}
              className=" appearance-none border-[1px] h-[42px] border-lightGray rounded-md w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
              onChange={(e) => setLectureName(e.target.value)}
            />
          </div>
          {sectionType === "lecture" ? (
            <div className="mb-4">
              <label
                htmlFor="videos"
                className="block sm:text-[13px] md:text-[15px] text-heading font-medium mb-2"
              >
                Upload Lectures
              </label>
              <input
                type="file"
                name="videos"
                required
                id="videos"
                accept=".mp4"
                className=" appearance-none h-[42px] border-[1px] border-lightGray rounded w-full py-2 px-3 bg-white text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                onChange={(e) => {
                  handleVideoUpload(e);
                }}
              />
            </div>
          ) : sectionType === "quiz" ? (
            <div className="mb-[5%]">
              <p className="block sm:text-[13px] md:text-[15px] text-heading font-medium py-2  mb-2 w-[20%]">
                Quiz{" "}
              </p>
              <div className="relative">
                <select
                  className="appearance-none bg-white h-[42px] border-[1px] border-lightGray text-black text-sm rounded-md focus:ring-blue-500 focus:border-blue-500 block w-full py-3 pr-8 pl-4 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-black dark:focus:ring-blue-500 dark:focus:border-blue-500"
                  onChange={(e) => setQuizId(e.target.value)}
                >
                  <option selected className="my-5">
                    Choose quiz
                  </option>
                  {quizes.map((quiz) => (
                    <option value={quiz.quizId} className="my-2">
                      {quiz.name}
                    </option>
                  ))}
                </select>

                <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-700">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="16"
                    height="16"
                    fill="currentColor"
                    className="bi bi-chevron-down"
                    viewBox="0 0 16 16"
                  >
                    {" "}
                    <path
                      fillRule="evenodd"
                      d="M1.646 4.646a.5.5 0 0 1 .708 0L8 10.293l5.646-5.647a.5.5 0 0 1 .708.708l-6 6a.5.5 0 0 1-.708 0l-6-6a.5.5 0 0 1 0-.708z"
                    />{" "}
                  </svg>
                </div>
              </div>
            </div>
          ) : (
            <div className="mb-[5%]">
              {isLoading ? (
                <div className=" h-[10vh]">
                  <Spinner />
                </div>
              ) : (
                <>
                  <p className="block sm:text-[13px] md:text-[15px] text-heading font-medium py-2  mb-2 ">
                    Lecture Content{" "}
                  </p>
                  <div className="md:w-[100%] w-full flex flex-row justify-start">
                    <Editor
                      setDescription={setLectureContent}
                      description={lectureContent}
                    />
                  </div>
                </>
              )}
            </div>
          )}
        </Spin>
      </div>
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

export default SectionModal;
