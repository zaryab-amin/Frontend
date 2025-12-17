import React, { useEffect, useState } from "react";
import View from "../../assets/assets/Menu icons/view.png";
import Edit from "../../assets/assets/Menu icons/edit.png";
import Delete from "../../assets/assets/Menu icons/delete.png";
import { BiPlus } from "react-icons/bi";
import { RiAddBoxFill } from "react-icons/ri";
import { useGetCoursesQuery } from "../../features/courses/getCoursesApiSLice";
import { selectCurrentUser } from "../../features/auth/authSlice";
import { useDispatch, useSelector } from "react-redux";
import { AiOutlineClose } from "react-icons/ai";
import CourseCards from "./components/CourseCards";
import { Menu, Modal } from "antd";
import { useNavigate } from "react-router-dom";
import { useDeleteCourseMutation } from "../../features/courses/deleteCourseApiSlice";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useGetCourseTemplatesByUserQuery } from "../../features/templates/getTemplateCourseApiSlice";
import { useDeleteCourseTemplateMutation } from "../../features/templates/deleteTemplateCourseApiSlice";
import { useCreateCourseByTemplateMutation } from "../../features/courses/createCourseByTemplateApiSlice";
import Spinner from "../../components/Others/Spinner";
import { SiGoogleanalytics } from "react-icons/si";
import { MdPublishedWithChanges, MdUnpublished } from "react-icons/md";
import PublishModal from "./components/PublishModal";
import { useChangePublishStatusMutation } from "../../features/courses/changeCoursePrivacyApiSlice";

const Training = () => {
  const [courseId, setCourseId] = useState(null);
  const [courseObjectId, setCourseObjectId] = useState(null);
  const [courses, setCourses] = useState([]);
  const [courseTemplates, setCourseTemplates] = useState([]);
  const [buttonStatus, setButtonStatus] = useState("all");
  const [showModal, setShowModal] = useState(false);
  const [courseName, setCourseName] = useState(null);
  const [publishModal, setPublishModal] = useState(false);
  const [course, setCourse] = useState(null);

  const [createCourseByTemplate] = useCreateCourseByTemplateMutation();

  const { data, isSuccess, isError, error, refetch } = useGetCoursesQuery();

  const { data: courseTemplate, refetch: courseTemplateRefetch } =
    useGetCourseTemplatesByUserQuery();
  const navigate = useNavigate();

  const [deleteCourse, { isLoading }] = useDeleteCourseMutation();

  const [changePublishStatus, { isLoading: publishLoading }] =
    useChangePublishStatusMutation();

  const [deleteCourseTemplate, { isLoading: deleteCourseTemplateLoading }] =
    useDeleteCourseTemplateMutation();

  const handleDelete = async () => {
    try {
      const resp = await deleteCourse(courseId).unwrap();
      toast.success(resp.message);
      refetch();
    } catch (error) {
      if (error && typeof error === "object" && "data" in error) {
        const errorData = error as { data: { message: string } };
        toast.error(errorData.data.message);
      } else {
        toast.error("An error occurred");
      }
    }
  };

  const handleEdit = () => {
    navigate(`/edit-course/${courseId}`);
  };

  const handleAnalytics = async () => {
    navigate(`/course-analytics/${courseObjectId}`);
  };

  const handleDeleteTemplate = async () => {
    try {
      const resp = await deleteCourseTemplate(courseId).unwrap();
      toast.success(resp.message);
      courseTemplateRefetch();
    } catch (error) {
      if (error && typeof error === "object" && "data" in error) {
        const errorData = error as { data: { message: string } };
        toast.error(errorData.data.message);
      } else {
        toast.error("An error occurred");
      }
    }
  };

  const handleModal = () => {
    setShowModal(true);
  };

  const handleCreateCourseFromTemplate = async () => {
    try {
      const body = {
        templateId: courseId,
        courseName,
      };
      const resp = await createCourseByTemplate(body).unwrap();
      toast.success(resp.message);
      refetch();
      setShowModal(false);
      setCourseName(null);
    } catch (error) {
      if (error && typeof error === "object" && "data" in error) {
        const errorData = error as { data: { message: string } };
        toast.error(errorData.data.message);
      } else {
        toast.error("An error occurred");
      }
    }
  };

  const handleCourseStatus = async () => {
    try {
      const body = {
        courseId: courseId,
        status: !course?.isPublished,
      };
      const courseData = await changePublishStatus(body).unwrap();
      toast.success(courseData.message);
      setPublishModal(false);
      refetch();
    } catch (error) {
      toast.error(error.data.message);
    }
  };

  const courseMenu = (course) => (
    <Menu>
      <Menu.Item key="1">
        <div
          className="flex flex-row"
          onClick={() => navigate(`/training/overview/${courseId}`)}
        >
          <img src={View} className="w-[20px] h-[20px] mr-2" />
          <a target="_blank" rel="noopener noreferrer">
            View Details
          </a>
        </div>
      </Menu.Item>
      <Menu.Item key="2">
        <div className="flex flex-row" onClick={() => handleAnalytics()}>
          <SiGoogleanalytics className="w-[20px] h-[20px] mr-2 rounded-lg text-green-500" />
          <a target="_blank" rel="noopener noreferrer">
            Analytics
          </a>
        </div>
      </Menu.Item>
      <Menu.Item key="3">
        <div
          className="flex flex-row"
          onClick={() => {
            setCourse(course);
            setPublishModal(true);
          }}
        >
          {course?.isPublished ? (
            <MdPublishedWithChanges className="w-[20px] h-[20px] mr-2 rounded-lg text-green-500" />
          ) : (
            <MdUnpublished className="w-[20px] h-[20px] mr-2 rounded-lg text-orange-500" />
          )}

          <a target="_blank" rel="noopener noreferrer">
            {course?.isPublished ? "Published" : "Unpublished"}
          </a>
        </div>
      </Menu.Item>
      <Menu.Item key="4">
        <div className="flex flex-row" onClick={handleEdit}>
          <img src={Edit} className="w-[20px] h-[20px] mr-2" />
          <a target="_blank" rel="noopener noreferrer">
            Edit
          </a>
        </div>
      </Menu.Item>
      <Menu.Item key="5">
        <div className="flex flex-row" onClick={handleDelete}>
          <img src={Delete} className="w-[20px] h-[20px] mr-2 " />
          <a target="_blank" rel="noopener noreferrer">
            Delete
          </a>
        </div>
      </Menu.Item>
    </Menu>
  );

  const courseTemplateMenu = (
    <Menu>
      <Menu.Item key="1">
        <div className="flex flex-row" onClick={handleModal}>
          <img src={Edit} className="w-[20px] h-[20px] mr-2" />
          <a target="_blank" rel="noopener noreferrer">
            Create Course
          </a>
        </div>
      </Menu.Item>
      <Menu.Item key="2">
        <div className="flex flex-row" onClick={handleDeleteTemplate}>
          <img src={Delete} className="w-[20px] h-[20px] mr-2 " />
          <a target="_blank" rel="noopener noreferrer">
            Delete
          </a>
        </div>
      </Menu.Item>
    </Menu>
  );

  const user = useSelector(selectCurrentUser);

  useEffect(() => {
    if (data) {
      setCourses(data.data);
    }
  }, [data]);

  useEffect(() => {
    if (courseTemplate) {
      setCourseTemplates(courseTemplate.data);
    }
  }, [courseTemplate]);

  const handleCreateCourse = () => {
    navigate("/training/create-course");
  };

  return (
    <div className="w-full h-full  overflow-hidden md:pl-[3%] pl-[5%] pr-[10%] bg-inputBg">
      <div className="flex flex-col justify-between md:pt-[2%] pt-[10%] pb-[2%] w-full">
        <h2 className="text-heading md:text-[16px] text-[22px] font-medium leading-7 tracking-wider font-poppins">
          Hi {user.name},
        </h2>
        <p className="font-bold font-poppins md:text-[30px] text-[24px] md:my-[1%] my-[4%] text-heading">
          Welcome Back !
        </p>
      </div>
      <div className="flex flex-row justify-between">
        <button
          className="bg-violet px-2 py-3 sm:w-[70%] md:w-[30%] lg:w-[25%] xl:w-[18%] rounded-md text-white md:text-[18px] text-[16px] font-poppins font-medium"
          onClick={handleCreateCourse}
        >
          <div className="flex flex-row">
            <BiPlus className="w-[14%] mt-[1.2%]" />
            <p className="font-poppins font-semibold text-[15px]">
              Create new course
            </p>
          </div>
        </button>
      </div>
      <div className="border-t-[1px] w-full md:my-[3%] my-[10%] border-lightGray" />
      {isSuccess ? (
        <>
          {courses.length === 0 ? (
            <div className="w-full flex flex-row my-[2%]">
              <div className="md:w-[50%] w-full bg-white rounded-md flex flex-row flex-wrap shadow-lg hover:bg-purple-200 transition-background-colors duration-300 transform hover:scale-105">
                <div
                  className="w-[40%] bg-violet md:p-[5%] p-[3%] rounded-md cursor-pointer"
                  onClick={handleCreateCourse}
                >
                  <p className="w-[70%] md:text-[30px] text-[20px] font-bold text-white font-poppins leading-[35px]">
                    Create new Course
                  </p>
                  <div
                    className="flex flex-row justify-center my-[20%] hover:bg-violet hover:text-white"
                    // onClick={handleCreateCourse}
                  >
                    <RiAddBoxFill className="w-[20%] text-white h-[16%] rounded-md hover:bg-violet hover:text-white cursor-pointer" />
                  </div>
                </div>
                <div className="w-[50%] md:py-[5%] py-[2%] px-[4%] rounded-md">
                  <p className="font-poppins md:leading-7 leading-6 font-bold md:text-[22px] text-[16px]">
                    Create, Manage & Publish with ease
                  </p>
                  <p className="font-poppins font-thin my-[5%] text-cardText text-left md:text-[18px] text-[14px]">
                    Learn how artificial intelligence is reshaping the way
                    marketing is done at both large and small organisations.
                  </p>
                  <a
                    href="#"
                    className="decoration-0 cursor-pointer md:text-[18px] text-[14px] text-violet font-poppins font-thin transition-colors duration-300 hover:text-purple-700"
                  >
                    See what’s new
                  </a>
                </div>
              </div>
            </div>
          ) : (
            <div>
              <div className="flex flex-wrap flex-row justify-start">
                <button
                  className={`sm:w-[25%] md:w-[10%] xl:w-[7%] text-menu py-[0.5%] pr-[1%] pl-[0.5%] rounded-md hover:bg-violet hover:text-white ${
                    buttonStatus === "all"
                      ? "bg-violet text-white"
                      : "bg-toggleButton text-cardText"
                  } md:mx-[0.5%] mx-[2%] font-semibold`}
                  onClick={() => setButtonStatus("all")}
                >
                  All
                </button>

                <button
                  className={`sm:w-[35%] md:w-[17%] xl:w-[10%] text-menu py-[0.5%] pr-[1%] pl-[0.5%] rounded-md hover:bg-violet hover:text-white ${
                    buttonStatus === "templates"
                      ? "bg-violet text-white"
                      : "bg-toggleButton text-cardText"
                  } mx-[0.5%] font-medium`}
                  onClick={() => setButtonStatus("templates")}
                >
                  Templates
                </button>
              </div>
              {buttonStatus === "all" ? (
                <>
                  <div className="flex md:flex-row flex-col flex-wrap justify-left my-[3%] w-full">
                    {isLoading ? (
                      <div className="flex flex-col items-center justify-center w-screen h-screen">
                        <Spinner />
                      </div>
                    ) : (
                      <>
                        {courses.map((course) => (
                          <CourseCards
                            type="course"
                            course={course}
                            setCourse={setCourse}
                            courseMenu={() => courseMenu(course)}
                            setCourseId={setCourseId}
                            setCourseObjectId={setCourseObjectId}
                          />
                        ))}
                      </>
                    )}
                  </div>
                </>
              ) : (
                <>
                  {courseTemplates.length > 0 ? (
                    <>
                      <div className="flex md:flex-row flex-col flex-wrap justify-left my-[3%] w-full">
                        {deleteCourseTemplateLoading ? (
                          <div className="flex flex-col items-center justify-center w-screen h-screen">
                            <Spinner />
                          </div>
                        ) : (
                          <>
                            {courseTemplates.map((course) => (
                              <CourseCards
                                type="template"
                                course={course}
                                courseMenu={courseTemplateMenu}
                                setCourseId={setCourseId}
                                setCourseObjectId={setCourseObjectId}
                              />
                            ))}
                          </>
                        )}
                      </div>
                    </>
                  ) : (
                    <p>No templates available</p>
                  )}
                </>
              )}
              <>
                {showModal ? (
                  <>
                    <div className="justify-center items-center flex overflow-x-hidden overflow-y-auto fixed inset-0 z-50 outline-none focus:outline-none">
                      <div className="relative w-[50vh] my-6 mx-auto max-w-3xl">
                        {/*content*/}
                        <div className="border-0 rounded-md shadow-lg relative flex flex-col w-full bg-white outline-none focus:outline-none">
                          {/*header*/}
                          <div className="flex items-start justify-between p-5rounded-t">
                            <button
                              className="p-1 ml-auto mr-[2%] mt-[1%] bg-transparent border-0 text-black opacity-5 float-right text-3xl leading-none font-semibold outline-none focus:outline-none"
                              onClick={() => setShowModal(false)}
                            >
                              <AiOutlineClose className=" text-black" />
                            </button>
                          </div>
                          {/*body*/}
                          <div className="relative px-6 py-1 flex-auto ">
                            <p className="my-4 text-black text-lg leading-relaxed w-full">
                              Create a new Course
                            </p>
                            <input
                              type="text"
                              className="p-2 w-full rounded-md border-[1px] border-slate-400 focus:border-violet active:border-violet"
                              placeholder="Enter title for Course"
                              onChange={(e) => setCourseName(e.target.value)}
                            />
                          </div>
                          {/*footer*/}
                          <div className="flex items-center justify-end p-6  rounded-b">
                            <button
                              className="text-red-500 background-transparent border-[2px] rounded-md border-red text-red font-bold uppercase px-6 py-2 text-sm outline-none focus:outline-none mr-1 mb-1 ease-linear transition-all duration-150"
                              type="button"
                              onClick={() => setShowModal(false)}
                            >
                              Cancel
                            </button>
                            <button
                              className="bg-violet rounded-md text-white active:bg-emerald-600 font-bold uppercase text-sm px-6 py-2.5  shadow hover:shadow-lg outline-none focus:outline-none mr-1 mb-1 ease-linear transition-all duration-150"
                              type="button"
                              onClick={handleCreateCourseFromTemplate}
                            >
                              Create Course
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="opacity-25 fixed inset-0 z-40 bg-black"></div>
                  </>
                ) : null}
              </>
            </div>
          )}
        </>
      ) : (
        <Spinner />
      )}

      <Modal title="" open={publishModal} footer={null} closable={false}>
        <PublishModal
          setPublishModal={setPublishModal}
          handleCourseStatus={handleCourseStatus}
          course={course}
          isLoading={publishLoading}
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
  );
};

export default Training;
