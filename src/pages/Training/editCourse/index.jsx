import React, { useEffect, useState } from "react";

import Editor from "../../../components/TextEditor";
import { Modal, Spin } from "antd";
import axios from "axios";
import { API_URL } from "../../../config/api";
import { useSelector } from "react-redux";
import { selectCurrenToken } from "../../../features/auth/authSlice";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useNavigate, useParams } from "react-router-dom";
import { TiDeleteOutline } from "react-icons/ti";
import { useGetCourseByIdQuery } from "../../../features/courses/getCourseByIdApiSLice";
import SectionModal from "../createCourse/SectionModal";
import Spinner from "../../../components/Others/Spinner";
import { BsCloudDownload } from "react-icons/bs";
import { useGenerateLectureByAIMutation } from "../../../features/courses/postCourses";
import ButtonLoader from "../../../components/Others/ButtonLoader";

const UpdateCourse = () => {
  const [sections, setSections] = useState([]);
  const [courseName, setCourseName] = useState("");
  const [description, setDescription] = useState("");
  const [videos, setVideos] = useState([]);
  const [sectionModals, setSectionModals] = useState(false);
  const [title, setTitle] = useState([]);
  const [course, setCourse] = useState(null);
  const [certificateText, setCertificateText] = useState(null);
  const [price, setPrice] = useState(null);
  const [sectionData, setSectionData] = useState(null);
  const [courseType, setCourseType] = useState("free");
  const [quizIds, setQuizIds] = useState([]);
  const [lectureContent, setlectureContent] = useState(null);
  const [sectionTypes, setSectionTypes] = useState([]);
  const [certificateDescription, setCertificateDescription] = useState(null);
  const [isCourseLoading, setIsCourseLoading] = useState(false);
  const [selectedImage, setSelectedImage] = useState(null);
  const [AIcount, setAIcount] = useState(0);
  const [imageLoading, setImageLoading] = useState(false);
  const [imageUpload, setImageUpload] = useState(false);

  const { courseId } = useParams();

  const { data, isLoading, isSuccess, isError, error } =
    useGetCourseByIdQuery(courseId);

  const [generateLectureByAI] = useGenerateLectureByAIMutation();

  useEffect(() => {
    let sectiontype = [];
    setCourse(data?.data);
    setCourseType(data?.data.courseType);
    setCourseName(data?.data.courseName);
    setSelectedImage(data?.data.courseImage);
    setDescription(data?.data.description);
    setCertificateDescription(data?.data.certificateDescription);
    setPrice(data?.data.coursePrice);

    const indexedSections = data?.data.lectures.map((lecture, index) => ({
      ...lecture,
      sectionIndex: index + 1,
    }));

    setSections(indexedSections);
  }, [data]);

  const navigate = useNavigate();

  const token = useSelector(selectCurrenToken);

  const handleAddSection = (newSection) => {
    console.log("new section------------->", newSection);
    setSections((prevSections) => {
      const existingSectionIndex = prevSections.findIndex(
        (section) => section.sectionIndex === newSection.sectionIndex
      );

      if (existingSectionIndex !== -1) {
        const updatedSections = [...prevSections];
        updatedSections[existingSectionIndex] = newSection;
        return updatedSections;
      } else {
        const updatedSections = [...prevSections, newSection];
        const updatedSectionsWithIndex = updatedSections.map(
          (section, index) => ({
            ...section,
            sectionIndex: index + 1,
          })
        );
        console.log(
          "updatedSectionsWithIndex-------------->",
          updatedSectionsWithIndex
        );
        return updatedSectionsWithIndex;
      }
    });
  };

  const handleImageUpload = async (event) => {
    setImageLoading(true);
    const file = event.target.files[0];

    // Check file size
    if (file.size > 5 * 1024 * 1024) {
      toast.error("File is over 5 MB");
      setImageLoading(false);
      return;
    }

    // Check file extension
    const allowedExtensions = ["png", "jpg", "jpeg"];
    const fileExtension = file.name.split(".").pop().toLowerCase();
    if (!allowedExtensions.includes(fileExtension)) {
      toast.error("File Extension Not Allowed");
      setImageLoading(false);
      return;
    }

    console.log("image------------>", file);

    const formData = new FormData();
    formData.append("courseImage", file);
    formData.append("folderName", "course-images");

    try {
      const res = await axios.post(`${API_URL}/s3/upload`, formData, {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "multipart/form-data",
        },
      });

      console.log("image------------>", res);
      setSelectedImage(res.data);
      setImageUpload(true);
      setImageLoading(false);
    } catch (error) {
      toast.error(
        error.response ? error.response.data.message : "File Failed to Upload"
      );
      setImageLoading(false);
    }
  };

  useEffect(() => {
    console.log("Sections: " + JSON.stringify(sections));
    console.log(quizIds);
    let newVideos = [];
    let newTitles = [];
    let newSectionTypes = [];
    let newQuizzes = [];
    let newLectureContent = [];
    sections?.map((section) => {
      newSectionTypes.push(section.lectureType);
      newTitles.push(section.title);
      if (section.quiz !== null) {
        newQuizzes.push(section.quiz);
      }
      if (section.video !== null) {
        newVideos.push(section.video);
      }
      if (section.lectureContent != null) {
        newLectureContent.push(section.lectureContent);
      }
    });
    setVideos(newVideos);
    setTitle(newTitles);
    setSectionTypes(newSectionTypes);
    setQuizIds(newQuizzes);
    setlectureContent(newLectureContent);
  }, [sections]);

  const handleDeleteSection = (index) => {
    const list = [...sections];
    list.splice(index, 1);
    setSections(list);
  };

  useEffect(() => {
    console.log(quizIds);
  }, [quizIds]);

  const handleCourseType = (e) => {
    const type = e.target.value;
    setCourseType(type);
    if (type === "free") {
      setSections([]);
    }
  };

  const handleSection = () => {
    setSectionModals(true);
  };

  const handleAILecture = async (body, sectionBody) => {
    console.log(sectionBody);

    const { sectionIndex, title } = sectionBody;

    const sectionIndexToUpdate = sections.findIndex(
      (section) => section.sectionIndex === sectionIndex
    );
    console.log("section-------------->", sectionBody);

    console.log(sectionIndexToUpdate);

    if (sectionIndexToUpdate === -1) {
      setSections((s) => {
        return [...s, sectionBody];
      });
    } else {
      setSections((prevSections) => {
        return prevSections.map((section) => {
          if (section.sectionIndex === sectionIndex) {
            return {
              ...section,
              ...sectionBody,
            };
          }
          return section;
        });
      });
    }
    setSectionModals(false);
    setAIcount(AIcount + 1);
    const response = await generateLectureByAI(body);

    const generatedLecture = `<div>${response.data.title}<br/>${response.data.description}</div>`;

    setSections((prevSections) => {
      return prevSections.map((section) => {
        if (section.sectionIndex === sectionIndex) {
          return {
            ...section,
            title: response.data.title,
            lectureContent: generatedLecture,
          };
        }
        return section;
      });
    });
    setAIcount(AIcount - 1);
    toast.success("lecture generated successfully");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (sections.length === 0) {
      toast.error("Kindly add sections");
      return false;
    }
    setIsCourseLoading(true);

    let body = {};
    if (imageUpload) {
      body = {
        courseId: courseId,
        courseName: courseName,
        courseType: courseType,
        courseImage: selectedImage.key,
        description: description,
        certificateDescription: certificateDescription,
        coursePrice: price,
        lectures: sections,
      };
    } else {
      body = {
        courseId: courseId,
        courseName: courseName,
        courseType: courseType,
        description: description,
        certificateDescription: certificateDescription,
        coursePrice: price,
        lectures: sections,
      };
    }
    // const body = {
    //   courseId: courseId,
    //   courseName: courseName,
    //   courseType: courseType,
    //   courseImage: selectedImage?.key ? selectedImage?.key : selectedImage,
    //   description: description,
    //   certificateDescription: certificateDescription,
    //   coursePrice: price,
    //   lectures: sections,
    // };

    console.log("body: " + JSON.stringify(body));
    try {
      const res = await axios
        .put(`${API_URL}/course/`, body, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        })
        .then((response) => {
          console.log(response);
          setIsCourseLoading(false);
          e.target.reset();
          toast.success(response.data.message);
          navigate("/training");
        })
        .catch((error) => {
          console.log(error.response.data.message);
          toast.error(error.response.data.message);
        });
    } catch (error) {
      console.log(error);
      toast.error(error);
      setIsCourseLoading(false);
    }
  };

  const handleSections = (index) => {
    console.log(sections[index]);
    setSectionData(sections[index]);
    setSectionModals(true);
  };

  const handleCertificateChange = (e) => {
    setCertificateText(e.target.value);
  };

  useEffect(() => {
    console.log("selected image------------->", selectedImage);
  }, [selectedImage]);
  return (
    <div className="w-full overflow-hidden pl-[3%] pt-[4%] md:pr-[10%] pr-[3%] bg-inputBg ">
      {sections?.length > 0 ? (
        <div>
          <form onSubmit={handleSubmit}>
            <div className="flex flex-row justify-between items-center">
              <p className="font-poppins font-bold  text-[20px] sm:text-[18px] lg:text-[20px]">
                Edit Course
              </p>
              <button
                className="md:w-[10%] w-[30%] bg-violet py-[0.5%] rounded-md text-white hover:bg-purple-700 hover:text-gray transition-colors duration-300 flex items-center justify-center"
                disabled={isCourseLoading}
                type="submit"
              >
                {isCourseLoading ? (
                  <ButtonLoader />
                ) : (
                  <p className="md:text-[20px] text-[17px] font-medium">Save</p>
                )}
              </button>
            </div>
            <div className="md:py-[3%] py-[5%] md:px-[2%] px-[3%] mt-[2%] rounded-t-lg">
              <input
                type="text"
                name="courseName"
                placeholder="Title of course"
                id="courseName"
                value={courseName}
                required
                style={{
                  fontSize: "28px",
                  height: "93px",
                  color: "white",
                  fontWeight: "300",
                }}
                className="appearance-none font-poppins rounded-md text-white md:w-[100%] w-full py-3 px-7 text-gray-700 leading-tight focus:outline-none focus:shadow-outline bg-violet placeholder-opacity-100 placeholder-gray-100"
                onChange={(e) => setCourseName(e.target.value)}
              />
              <div className="flex sm:flex-col md:flex-row justify-between">
                <div className="flex flex-col justify-between my-[5%] w-[90%]">
                  <p className="block text-heading md:text-[18px] text-[15px] font-bold py-2  mb-2 md:w-[20%] w-full">
                    Course Type
                  </p>
                  <div className="flex sm:flex-col md:flex-row sm:w-[700px] md:w-[490px] lg:w-[500px] xl:w-[700px] ">
                    <div
                      className={`border-[1px] rounded-md px-3 py-2  w-[25%] bg-white ${
                        courseType === "free"
                          ? "border-violet"
                          : "border-lightGray"
                      }`}
                    >
                      <label className="flex items-center">
                        <input
                          type="radio"
                          className="form-radio mr-2 appearance-none w-4 h-4 border-[1px] rounded-full checked:bg-violet"
                          checked={courseType === "free"}
                          onChange={() => setCourseType("free")}
                        />
                        <div className="mx-2">
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="20"
                            height="11"
                            viewBox="0 0 61 56"
                            fill="none"
                          >
                            <path
                              d="M37.7504 22.2721C37.7504 19.1923 34.5209 16.7041 30.5236 16.7041C26.5263 16.7041 23.2969 19.1923 23.2969 22.2721V50.112C23.2969 53.1918 26.5263 55.68 30.5236 55.68C34.5209 55.68 37.7504 53.1918 37.7504 50.112V22.2721Z"
                              fill="#383838"
                              fill-opacity="0.2"
                            />
                            <path
                              d="M14.4535 50.1121V38.9762C14.4535 35.8964 11.224 33.4082 7.22675 33.4082C3.22945 33.4082 0 35.8964 0 38.9762V50.1121C0 53.1919 3.22945 55.6801 7.22675 55.6801C11.224 55.6801 14.4535 53.1919 14.4535 50.1121Z"
                              fill="#6C45F6"
                            />
                            <path
                              d="M61.0004 5.56798V50.1118C61.0004 53.1916 57.7709 55.6798 53.7736 55.6798C49.7763 55.6798 46.5469 53.1916 46.5469 50.1118V5.56798C46.5469 2.48819 49.7763 0 53.7736 0C57.7709 0 61.0004 2.48819 61.0004 5.56798Z"
                              fill="#383838"
                              fill-opacity="0.2"
                            />
                          </svg>
                        </div>
                        <span className="font-poppins font-semibold text-heading text-[15px]">
                          Free
                        </span>
                      </label>
                    </div>
                    <div
                      className={`border-[1px] rounded-md px-3 py-2 w-[25%] sm:mx-0 md:mx-4 sm:my-2 md:my-0 bg-white ${
                        courseType === "freemium"
                          ? "border-violet"
                          : "border-lightGray"
                      }`}
                    >
                      <label className="flex items-center">
                        <input
                          type="radio"
                          className="form-radio mr-2 appearance-none w-4 h-4 border-[1px] rounded-full checked:bg-violet"
                          checked={courseType === "freemium"}
                          onChange={() => setCourseType("freemium")}
                        />
                        <div className="mx-2">
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="20"
                            height="11"
                            viewBox="0 0 65 56"
                            fill="none"
                          >
                            <path
                              d="M40.2216 22.2721C40.2216 19.1923 36.7804 16.7041 32.5209 16.7041C28.2615 16.7041 24.8203 19.1923 24.8203 22.2721V50.112C24.8203 53.1918 28.2615 55.68 32.5209 55.68C36.7804 55.68 40.2216 53.1918 40.2216 50.112V22.2721Z"
                              fill="#6C45F6"
                            />
                            <path
                              d="M15.4013 50.1121V38.9762C15.4013 35.8964 11.96 33.4082 7.70063 33.4082C3.44122 33.4082 0 35.8964 0 38.9762V50.1121C0 53.1919 3.44122 55.6801 7.70063 55.6801C11.96 55.6801 15.4013 53.1919 15.4013 50.1121Z"
                              fill="#6C45F6"
                            />
                            <path
                              d="M65.0028 5.56798V50.1118C65.0028 53.1916 61.5616 55.6798 57.3022 55.6798C53.0428 55.6798 49.6016 53.1916 49.6016 50.1118V5.56798C49.6016 2.48819 53.0428 0 57.3022 0C61.5616 0 65.0028 2.48819 65.0028 5.56798Z"
                              fill="#383838"
                              fill-opacity="0.2"
                            />
                          </svg>
                        </div>

                        <span className="font-poppins font-semibold text-heading text-[15px]">
                          Freemium
                        </span>
                      </label>
                    </div>
                    <div
                      className={`border-[1px] rounded-md px-3 py-2 w-[25%] sm:mx-0 md:mx-2  bg-white ${
                        courseType === "premium"
                          ? "border-violet"
                          : "border-lightGray"
                      }`}
                    >
                      <label className="flex items-center">
                        <input
                          type="radio"
                          className="form-radio mr-2 appearance-none w-4 h-4 border-[1px] rounded-full checked:bg-violet"
                          checked={courseType === "premium"}
                          onChange={() => setCourseType("premium")}
                        />
                        <div className="mx-2">
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="20"
                            height="11"
                            viewBox="0 0 47 56"
                            fill="none"
                          >
                            <path
                              d="M29.0813 22.2721C29.0813 19.1923 26.5931 16.7041 23.5133 16.7041C20.4335 16.7041 17.9453 19.1923 17.9453 22.2721V50.112C17.9453 53.1918 20.4335 55.68 23.5133 55.68C26.5931 55.68 29.0813 53.1918 29.0813 50.112V22.2721Z"
                              fill="#6C45F6"
                            />
                            <path
                              d="M11.1363 50.1126V38.9763C11.1363 35.8965 8.64803 33.4082 5.56815 33.4082C2.48827 33.4082 0 35.8965 0 38.9763V50.1126C0 53.1925 2.48827 55.6808 5.56815 55.6808C8.64803 55.6808 11.1363 53.1925 11.1363 50.1126Z"
                              fill="#6C45F6"
                            />
                            <path
                              d="M47.0031 5.56798V50.1118C47.0031 53.1916 44.515 55.6798 41.4352 55.6798C38.3554 55.6798 35.8672 53.1916 35.8672 50.1118V5.56798C35.8672 2.48819 38.3554 0 41.4352 0C44.515 0 47.0031 2.48819 47.0031 5.56798Z"
                              fill="#6C45F6"
                            />
                          </svg>
                        </div>
                        <span className="font-poppins font-semibold text-heading text-[15px]">
                          Premium
                        </span>
                      </label>
                    </div>
                  </div>
                </div>
                {courseType !== "free" && (
                  <div className="flex flex-col justify-between my-[5%] w-[100%]">
                    <p className="block text-heading md:text-[18px] text-[15px] font-bold py-2  mb-2 md:w-[20%] w-full">
                      Course Price
                    </p>
                    <div class="relative flex">
                      <span class="absolute left-2 top-1/2 transform -translate-y-1/2 rounded-md bg-white h-[35px] flex items-center justify-center">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="21"
                          height="21"
                          viewBox="0 0 21 21"
                          fill="none"
                        >
                          <path
                            d="M9.625 6.34692C8.689 6.60292 8.125 7.32192 8.125 7.99992C8.125 8.67792 8.689 9.39692 9.625 9.65192V6.34692ZM11.125 11.3479V14.6519C12.061 14.3969 12.625 13.6779 12.625 12.9999C12.625 12.3219 12.061 11.6029 11.125 11.3479Z"
                            fill="#6C45F6"
                          />
                          <path
                            fill-rule="evenodd"
                            clip-rule="evenodd"
                            d="M20.375 10.5C20.375 16.023 15.898 20.5 10.375 20.5C4.852 20.5 0.375 16.023 0.375 10.5C0.375 4.977 4.852 0.5 10.375 0.5C15.898 0.5 20.375 4.977 20.375 10.5ZM10.375 3.75C10.5739 3.75 10.7647 3.82902 10.9053 3.96967C11.046 4.11032 11.125 4.30109 11.125 4.5V4.817C12.755 5.109 14.125 6.334 14.125 8C14.125 8.19891 14.046 8.38968 13.9053 8.53033C13.7647 8.67098 13.5739 8.75 13.375 8.75C13.1761 8.75 12.9853 8.67098 12.8447 8.53033C12.704 8.38968 12.625 8.19891 12.625 8C12.625 7.322 12.061 6.603 11.125 6.347V9.817C12.755 10.109 14.125 11.334 14.125 13C14.125 14.666 12.755 15.891 11.125 16.183V16.5C11.125 16.6989 11.046 16.8897 10.9053 17.0303C10.7647 17.171 10.5739 17.25 10.375 17.25C10.1761 17.25 9.98532 17.171 9.84467 17.0303C9.70402 16.8897 9.625 16.6989 9.625 16.5V16.183C7.995 15.891 6.625 14.666 6.625 13C6.625 12.8011 6.70402 12.6103 6.84467 12.4697C6.98532 12.329 7.17609 12.25 7.375 12.25C7.57391 12.25 7.76468 12.329 7.90533 12.4697C8.04598 12.6103 8.125 12.8011 8.125 13C8.125 13.678 8.689 14.397 9.625 14.652V11.183C7.995 10.891 6.625 9.666 6.625 8C6.625 6.334 7.995 5.109 9.625 4.817V4.5C9.625 4.30109 9.70402 4.11032 9.84467 3.96967C9.98532 3.82902 10.1761 3.75 10.375 3.75Z"
                            fill="#6C45F6"
                          />
                        </svg>
                      </span>
                      <input
                        type="number"
                        name="coursePrice"
                        placeholder="Price of course"
                        id="coursePrice"
                        value={price}
                        required
                        step="0.01"
                        className=" appearance-none font-poppins border border-gray rounded-md  py-3 px-8 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                        onChange={(e) => setPrice(e.target.value)}
                        min="0"
                      />
                    </div>
                  </div>
                )}
              </div>
              <div className="flex flex-col  my-5">
                <label
                  htmlFor="name"
                  className="block text-heading md:text-[18px] text-[15px] font-bold py-2 font-poppins  mb-2 sm:w-full md:w-full"
                >
                  Add Image
                </label>
                <Spin spinning={imageLoading} delay={100}>
                  <div className="flex sm:flex-col md:flex-row justify-between items-start px-5 py-3 rounded-md border-dashed border-lightGray border-[2px] sm:w-full xl:w-[60%] bg-white ">
                    <div className="flex flex-col my-3">
                      <BsCloudDownload className="sm:w-[30px] md:w-[50px] h-[50px] mt-1 text-black cursor-pointer" />
                    </div>

                    <div className="flex flex-col  my-3">
                      <p className="font-poppins font-semibold text-heading sm:text-[13px] md:text-[17px]">
                        Select a file or drag and drop here
                      </p>
                      <p className="font-poppins font-normal text-[16px] text-activeToggleButton my-2">
                        JPG, PNG or JPEG, file size no more than 5MB
                      </p>
                    </div>
                    <label
                      htmlFor="fileInput"
                      className="relative border-[1px] rounded-md px-2 py-5 w-[200px] border-violet bg-white my-5"
                    >
                      <span className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-lg text-violet font-medium font-poppins bg-white">
                        Select File
                      </span>
                      <input
                        id="fileInput"
                        type="file"
                        accept="image/*"
                        className="opacity-0 absolute inset-0 w-full h-full"
                        onChange={handleImageUpload}
                      />
                    </label>

                    {selectedImage && (
                      <img
                        src={
                          selectedImage.url ? selectedImage?.url : selectedImage
                        }
                        className="sm:w-[50%] md:w-[10%]"
                        alt="Uploaded"
                      />
                    )}
                  </div>
                </Spin>
              </div>

              <div className="flex flex-col justify-between my-[6%]">
                <label
                  htmlFor="name"
                  className="block text-heading font-poppins md:text-[18px] text-[15px] font-bold py-2  my-3  w-full"
                >
                  Course Description
                </label>

                <div className="md:w-[80%] w-full  flex flex-row justify-start">
                  <Editor
                    setDescription={setDescription}
                    description={description}
                  />
                </div>
              </div>
              <div className="flex  flex-col justify-between md:mt-[10%] mt-[60%]">
                <label
                  htmlFor="name"
                  className="block text-heading font-poppins md:text-[18px] text-[15px] font-bold py-2  mb-2  w-full"
                >
                  Certificate Description
                </label>
                <textarea
                  type="text"
                  name="certificateDescription"
                  placeholder="Type certificate description here..."
                  id="certificateDescription"
                  value={certificateDescription}
                  required
                  className=" appearance-none border-[1px] border-lightGray rounded-md md:w-[80%] w-full py-3 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline font-poppins"
                  onChange={(e) => setCertificateDescription(e.target.value)}
                />
              </div>
            </div>
          </form>
          <div className="  pt-[3%] px-[2%]  rounded-b-md sm:mb-[20%] md:mb-[10%]">
            <div className="flex flex-row justify-between sm:w-full md:w-[80%]">
              <p className="font-poppins font-bold text-heading text-[20px]">
                Sections
              </p>
              <button
                className="sm:w-[35%] md:w-[30%] lg:w-[20%] text-center text-white py-[0.5%] rounded-md  bg-violet"
                onClick={handleSection}
              >
                Add Section
              </button>
            </div>
            <div className="sm:w-full md:w-[80%] my-[2%] ">
              {sections?.map((section, index) => (
                <div
                  key={section.sectionIndex}
                  className=" flex flex-row justify-between py-2  px-5 border-[1px] border-lightGray bg-white rounded-md my-2"
                >
                  <div
                    className="w-[80%]"
                    onClick={() => handleSections(index)}
                  >
                    <p>{section.title}</p>
                  </div>
                  <TiDeleteOutline
                    className="md:w-[3%] w-[12%] h-[3%] cursor-pointer text-red"
                    onClick={() => handleDeleteSection(index)}
                  />
                </div>
              ))}
            </div>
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
          <Modal title="" open={sectionModals} closable={false} footer={null}>
            <SectionModal
              handleAddSection={handleAddSection}
              setSectionModal={setSectionModals}
              courseType={course?.courseType}
              sectionData={sectionData}
              setSectionData={setSectionData}
              sections={sections}
              handleAILecture={handleAILecture}
            />
          </Modal>
        </div>
      ) : (
        <Spinner />
      )}
    </div>
  );
};

export default UpdateCourse;
