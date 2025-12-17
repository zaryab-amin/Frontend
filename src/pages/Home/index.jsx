import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { RiAddBoxFill } from "react-icons/ri";
import { BsGrid1X2Fill, BsListCheck } from "react-icons/bs";
import { BiPlus } from "react-icons/bi";
import { AiOutlineClose } from "react-icons/ai";
import { Menu, Modal } from "antd";
import Edit from "../../assets/assets/Menu icons/edit.png";
import Delete from "../../assets/assets/Menu icons/delete.png";
import View from "../../assets/assets/Menu icons/view.png";
import { selectCurrentUser } from "../../features/auth/authSlice";
import { useSelector } from "react-redux";
import { useGetQuizesByUserQuery } from "../../features/quizes/quizApiSlice";
import { SiGoogleanalytics } from "react-icons/si";
import ShareExam from "./components/shareExam";
import QuizTable from "./components/QuizTable";
import Overview from "./components/Overview";
import "./index.css";
import { useDeleteQuizMutation } from "../../features/quizes/deleteQuizApiSlice";
import { useGetTemplatesByUserQuery } from "../../features/templates/getTemplatesAPiSlice";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import QuizCards from "./components/quizCards";
import { useCreateQuizByTemplateMutation } from "../../features/quizes/createQuizByTemplateApiSlice";
import CreateQuizFromTemplate from "./components/CreateQuizFromTemplate";
import PublishModal from "../Quiz/CreateQuiz/PublishModal";
import { usePublishQuizMutation } from "../../features/quizes/publishQuizApiSlice";
import Spinner from "../../components/Others/Spinner";
import { FaShare } from "react-icons/fa";
import { useDeleteQuizTemplateMutation } from "../../features/templates/deleteTemplateCourseApiSlice";
import Folder from "./components/Folder";
import {useAcademyStore } from "../../store/useStore"  

const Home = ({ setQuizName, quizName, setShowSIdebar, ...rest }) => {
  const [quizes, setQuizes] = useState([]);
  const [toggle, setToggle] = useState("grid");
  const [showModal, setShowModal] = useState(false);
  const [shareModel, setShareModel] = useState(false);
  const [overviewModel, setOverviewModel] = useState(false);
  const [quizId, setQuizId] = useState(null);
  const [templates, setTemplates] = useState([]);
  const [buttonStatus, setButtonStatus] = useState("all");
  const [showCreateQuiz, setShowCreateQuiz] = useState(false);
  const [publishModal, setPublishModal] = useState(false);

  const user = useSelector(selectCurrentUser);

  const {
    data: userQuizes,
    isSuccess,
    isError,
    error,
    refetch,
  } = useGetQuizesByUserQuery();

  const { data: userTemplates, refetch: templateRefetch } =
    useGetTemplatesByUserQuery();

  const [deleteQuiz, { isLoading }] = useDeleteQuizMutation();

  const [deleteQuizTemplate, { isLoading: deleteQuizTemplateLoading }] =
    useDeleteQuizTemplateMutation();

  const [createQuizByTemplate] = useCreateQuizByTemplateMutation();

  const [publishQuiz, { isLoading: publishQuizLoading }] =
    usePublishQuizMutation();

  useEffect(() => {
    setShowSIdebar(true);
  }, []);

  useEffect(() => {
    if (userTemplates) {
      setTemplates(userTemplates.data);
    }
  }, [userTemplates]);

  useEffect(() => {
    if (userQuizes) {
      setQuizes(userQuizes.data);
    }
  }, [userQuizes]);

  const navigate = useNavigate();

  const handleCreateQuiz = () => {
    setShowModal(true);
  };

  const handleDelete = async () => {
    try {
      const resp = await deleteQuiz(quizId).unwrap();
      toast.success(resp.message);
      refetch();
    } catch (error) {
      toast.error(error.data.message);
    }
  };

  const handleDeleteTemplate = async () => {
    try {
      const resp = await deleteQuizTemplate(quizId).unwrap();
      toast.success(resp.message);
      templateRefetch();
    } catch (error) {
      toast.error(error.data.message);
    }
  };

  const handleEdit = async () => {
    navigate(`/edit-quiz/${quizId}`);
  };

  const handleAnalytics = async () => {
    console.log(quizId);
    navigate(`/quiz-analytics/${quizId}`);
  };

  const handleTemplate = async () => {
    navigate(`/edit-template/${quizId}`);
  };

  const handleCreateQuizByTemplate = async () => {
    try {
      const body = {
        templateId: quizId,
        name: quizName,
      };
      const resp = await createQuizByTemplate(body).unwrap();
      toast.success(resp.message);
      refetch();
      setQuizName(null);
      setShowCreateQuiz(false);
    } catch (error) {
      toast.error(error.data.message);
    }
  };

  const handlePublishQuiz = async () => {
    try {
      const body = {
        quizId: quizId,
      };
      const quizData = await publishQuiz(body).unwrap();
      toast.success(quizData.message);
      setPublishModal(false);
      setShareModel(true);
    } catch (error) {
      toast.error(error.data.message);
    }
  };
  const unPublishedMenu = (
    <Menu>
      <Menu.Item key="1">
        <div className="flex flex-row" onClick={() => setPublishModal(true)}>
          <img src={Edit} className="w-[20px] h-[20px] mr-2" />
          <a target="_blank" rel="noopener noreferrer">
            Publish
          </a>
        </div>
      </Menu.Item>
      <Menu.Item key="2">
        <div className="flex flex-row" onClick={handleEdit}>
          <img src={Edit} className="w-[20px] h-[20px] mr-2" />
          <a target="_blank" rel="noopener noreferrer">
            Edit
          </a>
        </div>
      </Menu.Item>
      <Menu.Item key="3">
        <div className="flex flex-row" onClick={handleDelete}>
          <img src={Delete} className="w-[20px] h-[20px] mr-2 " />
          <a target="_blank" rel="noopener noreferrer">
            Delete
          </a>
        </div>
      </Menu.Item>
    </Menu>
  );

  const templateMenu = (
    <Menu>
      <Menu.Item key="1">
        <div className="flex flex-row" onClick={() => setShowCreateQuiz(true)}>
          <img src={Edit} className="w-[20px] h-[20px] mr-2" />
          <a target="_blank" rel="noopener noreferrer">
            Create Quiz
          </a>
        </div>
      </Menu.Item>
      <Menu.Item key="2">
        <div className="flex flex-row" onClick={handleTemplate}>
          <img src={Edit} className="w-[20px] h-[20px] mr-2 " />
          <a target="_blank" rel="noopener noreferrer">
            Edit
          </a>
        </div>
      </Menu.Item>
      <Menu.Item key="3">
        <div className="flex flex-row" onClick={handleDeleteTemplate}>
          <img src={Delete} className="w-[20px] h-[20px] mr-2 " />
          <a target="_blank" rel="noopener noreferrer">
            Delete
          </a>
        </div>
      </Menu.Item>
    </Menu>
  );

  const publishedMenu = (
    <Menu>
      <Menu.Item key="1">
        <div className="flex flex-row" onClick={() => setOverviewModel(true)}>
          <img src={View} className="w-[20px] h-[20px] mr-2" />
          <a target="_blank" rel="noopener noreferrer">
            View Details
          </a>
        </div>
      </Menu.Item>
      <Menu.Item key="2">
        <div className="flex flex-row" onClick={handleEdit}>
          <img src={Edit} className="w-[20px] h-[20px] mr-2 " />
          <a target="_blank" rel="noopener noreferrer">
            Edit
          </a>
        </div>
      </Menu.Item>
      <Menu.Item key="3">
        <div className="flex flex-row" onClick={handleAnalytics}>
          <SiGoogleanalytics className="w-[20px] h-[20px] mr-2 rounded-lg text-green-500" />
          <a target="_blank" rel="noopener noreferrer">
            Analytics
          </a>
        </div>
      </Menu.Item>
      <Menu.Item key="4">
        <div className="flex flex-row" onClick={() => setShareModel(true)}>
          <FaShare className="w-[20px] h-[20px] mr-2 rounded-lg text-blue-500" />
          <a target="_blank" rel="noopener noreferrer">
            Share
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

  const handleQuiz = () => {
    if (quizName === null) {
      toast.error("Kindly enter name for quiz");
      return false;
    }
    navigate("/create-quiz");
  };

  const formatDate = (timestamp) => {
    const date = new Date(timestamp);
    const result = date.toDateString();
    return result;
  };

  useEffect(() => {
    if (userQuizes !== undefined && userTemplates !== undefined) {
      if (buttonStatus !== "templates") {
        setQuizes(userQuizes.data);
      } else {
        setTemplates(userTemplates.data);
      }
    }
  }, [buttonStatus, userQuizes, userTemplates]);

  return (
    <div className="w-full h-full">
      {user ? (
        <>
          <div className="w-full h-full overflow-hidden md:pl-[3%] pl-[5%] pr-[10%] bg-inputBg">
            <div className="flex flex-col justify-between md:pt-[2%] pt-[10%]  w-full">
              <h2 className="text-heading md:text-[16px] text-[22px] font-medium leading-7 tracking-wider font-poppins">
                Hi {user.name},
              </h2>
              <p className="font-bold font-poppins md:text-[30px] text-[24px] md:my-[1%] my-[4%] text-heading">
                Welcome Back !
              </p>
            </div>
            <div className="flex flex-row justify-between md:my-0 my-[5%]">
              <button
                className="bg-violet px-2 py-3 sm:w-[50%] md:w-[30%] lg:w-[25%] xl:w-[15%] rounded-md text-white md:text-[18px] text-[16px] font-poppins font-medium"
                onClick={handleCreateQuiz}
              >
                <div className="flex flex-row">
                  <BiPlus className="w-[14%] mt-[1.2%]" />
                  <p className="font-poppins font-semibold text-[15px]">
                    Create new Quiz
                  </p>
                </div>
              </button>
              <div className=" hidden flex-row justify-start mr-[3%] w-[20%] rounded-lg">
                <div
                  className={`w-[40%] flex flex-row py-[1%] px-[3%] ${
                    toggle === "grid"
                      ? "bg-activeToggleButton"
                      : "bg-toggleButton"
                  } rounded-l-lg`}
                  onClick={() => setToggle("grid")}
                >
                  <BsGrid1X2Fill
                    className={`w-[30%]  mt-[12%] mr-[8%] h-[45%] ${
                      toggle === "grid" ? "text-white" : "text-black"
                    }`}
                  />
                  <p
                    className={`font-poppins text-[17px] mt-[8%] ${
                      toggle === "grid" ? "text-white" : "text-black"
                    }`}
                  >
                    Grid
                  </p>
                </div>
                <div
                  className={`w-[45%] flex flex-row py-[1%] px-[3%] ${
                    toggle === "list"
                      ? "bg-activeToggleButton"
                      : "bg-toggleButton"
                  } rounded-r-lg`}
                  onClick={() => setToggle("list")}
                >
                  <BsListCheck
                    className={`w-[30%] mt-[10%] mr-[8%] h-[55%] ${
                      toggle === "list" ? "text-white" : "text-black"
                    }`}
                  />
                  <p
                    className={`font-poppins text-[17px] mt-[7%] ${
                      toggle === "list" ? "text-white" : "text-black"
                    }`}
                  >
                    List
                  </p>
                </div>
              </div>
            </div>
            <div className="border-t-[1px] w-full md:my-[3%] my-[10%] border-lightGray" />

            <>
              {isSuccess ? (
                <>
                  {quizes.length === 0 ? (
                    <div className="w-full flex flex-row my-[2%]">
                      <div className="w-[50%] bg-white rounded-md flex flex-row flex-wrap shadow-lg hover:bg-purple-200 transition-background-colors duration-300 transform hover:scale-105">
                        <div
                          className="w-[40%] bg-violet p-[5%] rounded-md cursor-pointer"
                          onClick={handleCreateQuiz}
                        >
                          <p className="w-[70%] text-[30px] font-bold text-white font-poppins leading-[35px]">
                            Create new Quiz
                          </p>
                          <div
                            className="flex flex-row justify-center my-[20%]"
                            // onClick={handleCreateQuiz}
                          >
                            <RiAddBoxFill className="w-[20%] text-white h-[16%] rounded-lg hover:bg-violet hover:text-white cursor-pointer" />
                          </div>
                        </div>
                        <div className="w-[50%] py-[5%] px-[4%] rounded-md">
                          <p className="font-poppins leading-7 font-bold text-[22px]">
                            Create, Manage & Publish with ease
                          </p>
                          <p className="font-poppins font-thin my-[5%] text-cardText text-justify text-[18px]">
                            Learn how artificial intelligence is reshaping the
                            way marketing is done at both large and small
                            organisations.
                          </p>
                          <a
                            href="#"
                            className="decoration-0 cursor-pointer text-[18px] text-violet font-poppins font-thin transition-colors duration-300 hover:text-purple-700"
                          >
                            See what’s new
                          </a>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <>
                      <div className="flex flex-wrap flex-row justify-start">
                        <button
                          className={`w-[25%] sm:w-[25%] md:w-[10%] xl:w-[7%] text-menu py-2 px-3 rounded-lg hover:bg-violet hover:text-white ${
                            buttonStatus === "all"
                              ? "bg-violet text-white"
                              : "bg-toggleButton text-cardText"
                          } md:mx-[0.5%] mx-[2%] text-[15px] font-medium`}
                          onClick={() => setButtonStatus("all")}
                        >
                          All
                        </button>
                        <button
                          className={`w-[32%] sm:w-[32%] md:w-[17%] xl:w-[10%] text-menu py-2 px-3 rounded-lg hover:bg-violet hover:text-white ${
                            buttonStatus === "published"
                              ? "bg-violet text-white"
                              : "bg-toggleButton text-cardText"
                          } md:mx-[0.5%] mx-[2%] font-medium`}
                          onClick={() => setButtonStatus("published")}
                        >
                          Published
                        </button>
                        <button
                          className={`w-[34%] sm:w-[34%] md:w-[18%] xl:w-[10%] text-menu py-2 px-3 rounded-lg hover:bg-violet hover:text-white ${
                            buttonStatus === "templates"
                              ? "bg-violet text-white"
                              : "bg-toggleButton text-cardText"
                          } mx-[0.5%] font-medium`}
                          onClick={() => setButtonStatus("templates")}
                        >
                          Templates
                        </button>
                      </div>
                      {toggle === "grid" ? (
                        <div>
                          {buttonStatus !== "templates" ? (
                            <div className="flex md:flex-row flex-col flex-wrap justify-left my-[3%] w-full">
                              {/* <Folder
                                setQuizId={setQuizId}
                                unPublishedMenu={unPublishedMenu}
                                publishedMenu={publishedMenu}
                                Edit={Edit}
                                Delete={Delete}
                                quizId={quizId}
                              /> */}
                              {quizes.map((quiz) => (
                                <QuizCards
                                  type="quiz"
                                  quiz={quiz}
                                  setQuizId={setQuizId}
                                  unPublishedMenu={unPublishedMenu}
                                  publishedMenu={publishedMenu}
                                  templateMenu={templateMenu}
                                  formatDate={formatDate}
                                />
                              ))}
                            </div>
                          ) : (
                            <div className="flex md:flex-row flex-col flex-wrap justify-left my-[3%] w-full">
                              {deleteQuizTemplateLoading ? (
                                <div className="flex flex-col items-center justify-center w-screen h-screen">
                                  <Spinner />
                                </div>
                              ) : (
                                <>
                                  {templates.map((template) => (
                                    <QuizCards
                                      type="template"
                                      quiz={template}
                                      setQuizId={setQuizId}
                                      unPublishedMenu={unPublishedMenu}
                                      publishedMenu={publishedMenu}
                                      templateMenu={templateMenu}
                                      formatDate={formatDate}
                                    />
                                  ))}
                                </>
                              )}
                            </div>
                          )}
                        </div>
                      ) : (
                        <>
                          <QuizTable
                            quizes={
                              buttonStatus !== "templates" ? quizes : templates
                            }
                            formatDate={formatDate}
                          />
                        </>
                      )}
                    </>
                  )}
                </>
              ) : (
                <Spinner />
              )}
            </>

            {showModal ? (
              <>
                <div className="justify-center items-center flex overflow-x-hidden overflow-y-auto fixed inset-0 z-50 outline-none focus:outline-none">
                  <div className="relative sm:w-[40vh] md:w-[50vh] my-6 mx-auto max-w-3xl">
                    {/*content*/}
                    <div className="border-0 rounded-lg shadow-lg relative flex flex-col w-full bg-white outline-none focus:outline-none">
                      {/*header*/}
                      <div className="flex items-start justify-between p-5rounded-t"></div>
                      {/*body*/}
                      <div className="relative px-6 py-1 flex-auto ">
                        <p className="my-4 text-heading font-poppins text-lg leading-relaxed w-full">
                          Create new Quiz
                        </p>
                        <input
                          type="text"
                          className="p-2 w-full rounded-lg border-[1px] font-poppins border-lightGray focus:border-violet active:border-violet"
                          placeholder="Enter title for Quiz"
                          onChange={(e) => setQuizName(e.target.value)}
                        />
                      </div>
                      {/*footer*/}
                      <div className="flex items-center justify-end p-6  rounded-b">
                        <button
                          className="text-red-500 border-[1px] rounded-lg border-red text-red font-medium uppercase px-6 py-2 text-sm outline-none focus:outline-none mr-2 mb-1 ease-linear transition-all duration-150 hover:bg-red-500 transform hover:scale-105"
                          type="button"
                          onClick={() => setShowModal(false)}
                        >
                          Cancel
                        </button>
                        <button
                          className="bg-violet rounded-lg text-white font-bold uppercase text-sm px-6 py-2.5 shadow hover:shadow-lg outline-none focus:outline-none mr-2 mb-1 ease-linear transition-all duration-150 hover:bg-indigo-600 transform hover:scale-105"
                          type="button"
                          onClick={handleQuiz}
                        >
                          Create Quiz
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="opacity-25 fixed inset-0 z-40 bg-black"></div>
              </>
            ) : null}
          </div>

          {showCreateQuiz ? (
            <CreateQuizFromTemplate
              setQuizName={setQuizName}
              setShowCreateQuiz={setShowCreateQuiz}
              handleCreateQuizByTemplate={handleCreateQuizByTemplate}
            />
          ) : null}
          <Modal title="" open={shareModel} closable={false} footer={null}>
            <ShareExam setShareModel={setShareModel} quizId={quizId} />
          </Modal>

          <Modal title="" open={publishModal} footer={null} closable={false}>
            <PublishModal
              setPublishModal={setPublishModal}
              handlePublishQuiz={handlePublishQuiz}
            />
          </Modal>

          <Modal
            title=""
            open={overviewModel}
            destroyOnClose={true}
            closable={false}
            footer={null}
            className="bg-input"
          >
            <Overview quizId={quizId} setOverviewModel={setOverviewModel} />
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
        </>
      ) : (
        <p>Loading...</p>
      )}
    </div>
  );
};

export default Home;
