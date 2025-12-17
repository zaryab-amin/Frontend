import React, { useEffect, useState } from "react";
import QuizTopBar from "../../../components/TopBar/QuizTopBar";
import { useParams } from "react-router-dom";
import { useGetQuizesByIdQuery } from "../../../features/quizes/quizByIdApiSlice";
import { CiMenuKebab } from "react-icons/ci";
import { BiPlus } from "react-icons/bi";
import MCQS from "../../../assets/assets/Dropdown icons/mcqs.png";
import Check from "../../../assets/assets/Dropdown icons/checkbox.png";
import Yes from "../../../assets/assets/Dropdown icons/yes.png";
import Blanks from "../../../assets/assets/Dropdown icons/blanks.png";
import Delete from "../../../assets/assets/Menu icons/delete.png";
import { Dropdown, Modal, Switch } from "antd";
import { AiTwotoneVideoCamera } from "react-icons/ai";
import { BsFillFileImageFill } from "react-icons/bs";
import QuestionModal from "../CreateQuiz/QuestionModal";
import DeleteQuizModal from "../CreateQuiz/DeleteModal";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import SaveModal from "../CreateQuiz/SaveModal";
import { useEditQuizMutation } from "../../../features/quizes/editQuizApiSlice";
import PublishModal from "../CreateQuiz/PublishModal";
import { usePublishQuizMutation } from "../../../features/quizes/publishQuizApiSlice";
import ShareExam from "../../Home/components/shareExam";
import Spinner from "../../../components/Others/Spinner";

const EditQuiz = ({ quizName, setShowSIdebar, ...rest }) => {
  const questionOption = [
    {
      title: "Multiple Choice",
      type: "mcqs",
      img: MCQS,
    },
    {
      title: "Yes/no",
      type: "yes/no",
      img: Yes,
    },
    {
      title: "Descriptive Question",
      type: "descriptiveQuestion",
      img: Check,
    },
  ];
  const [templateModal, setTemplateModal] = useState(false);
  const [quiz, setQuiz] = useState(null);
  const [addQuestions, setAddQuestions] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [questionType, setQuestionType] = useState("mcqs");
  const [question, setQuestion] = useState(null);
  const [descriptiveAnswers, setDescriptiveAnswers] = useState([]);
  const [selectIndex, setSelectIndex] = useState(null);
  const [deleteModal, setDeleteModal] = useState(false);
  const [selectedOption, setSelectedOption] = useState("");
  const [answers, setAnswers] = useState({});
  const [options, setOptions] = useState([]);
  const [selectedAnswer, setSelectedAnswer] = useState({});
  const [publishModal, setPublishModal] = useState(false);
  const [shareModel, setShareModel] = useState(false);
  const [tabSwitchings, setTabSwitchings] = useState(true);
  const [screenShotTime, setScreenShotTime] = useState(60000);
  const [numberofAttempts, setNumberOfAttempts] = useState(3);

  const [editQuiz] = useEditQuizMutation();
  const [publishQuiz, { isLoading: publishQuizLoading }] =
    usePublishQuizMutation();

  console.log(quizName);

  const items = [
    {
      key: "1",
      label: (
        <div className="flex flex-row" onClick={() => setDeleteModal(true)}>
          <img src={Delete} className="w-[20px] h-[20px] mr-2" />
          <a target="_blank" rel="noopener noreferrer">
            Delete
          </a>
        </div>
      ),
    },
  ];
  const { quizId } = useParams();

  const { data, isLoading, isSuccess, isError, error } =
    useGetQuizesByIdQuery(quizId);

  useEffect(() => {
    if (data) {
      setQuiz(data.data);
      setAddQuestions(data.data.questions);
      setSelectedAnswer(data.data.answers);
      console.log("data---------->", data);
    }
  }, [data]);

  const handleQuestion = (question, index) => {
    setQuestion(question);
    console.log(question);
    setSelectIndex(index);
  };

  useEffect(() => {
    console.log("data---------->", addQuestions);
    //   const data = addQuestions.map((question, index) => {
    //     question.question_number = index + 1;
    //     return question;
    //   });
  }, [addQuestions]);

  useEffect(() => {
    if (question !== null) {
      const newData = { ...question };
      const options = newData.options;
      setOptions(options);
      const descriptiveAnswers = newData.descriptiveAnswers;
      setDescriptiveAnswers(descriptiveAnswers);
    }
  }, [question]);

  const handleTabChange = (checked) => {
    console.log(`switch to ${checked}`);
    setTabSwitchings(checked);
  };

  const handleAddQuestion = (questionType) => {
    console.log("question type: " + questionType);
    if (questionType === "yes/no") {
      setAddQuestions((s) => {
        return [
          ...s,
          {
            question_number: s.length + 1,
            question: "",
            questionType: questionType,
            descriptiveAnswers: [],
            options: [
              {
                id: 0,
                optionNumber: 1,
                value: "Yes",
              },
              {
                id: 1,
                optionNumber: 2,
                value: "No",
              },
            ],
          },
        ];
      });
    } else {
      setAddQuestions((s) => {
        return [
          ...s,
          {
            question_number: s.length + 1,
            question: "",
            questionType: questionType,
            options: [],
            descriptiveAnswers: [],
          },
        ];
      });
    }
  };
  const handleDeleteQuestion = (index) => {
    const list = [...addQuestions];
    list.splice(index, 1);
    setAddQuestions(list);
    setDeleteModal(false);
  };

  const onChange = (checked) => {
    console.log(`switch to ${checked}`);
  };

  const addInput = () => {
    if (question.questionType !== "yes/no" && options.length >= 4) {
      toast.error(
        "You have reached maximum limit to add choices in this type of question."
      );
      return false;
    } else if (question.questionType === "yes/no" && options.length >= 2) {
      toast.error(
        "You have reached maximum limit to add choices in this type of question."
      );
      return false;
    } else if (question.questionType === "descriptiveQuestion") {
      console.log(question.descriptiveAnswers.length);
      if (question.descriptiveAnswers.length >= 5) {
        toast.error(
          "You have reached maximum limit to add choices in this type of question."
        );
        return false;
      }
      const newData = { ...question };

      const newAnswers = newData.descriptiveAnswers;
      const latestAnswers = [...newAnswers];
      console.log(newAnswers);

      const newAnswer = {
        id: newAnswers.length,
        answerNumber: newAnswers.length + 1,
        value: "",
      };

      console.log("new answer---->", newAnswer);
      latestAnswers.push(newAnswer);
      console.log("new answer---->", newAnswers);
      newData.descriptiveAnswers = latestAnswers;
      console.log(newData);

      setQuestion(newData);

      setDescriptiveAnswers(latestAnswers);
      const index = addQuestions.findIndex(
        (item) => item.question_number === newData.question_number
      );
      console.log("index------------------->", index);
      const updatedItems = [
        ...addQuestions.slice(0, index),
        newData,
        ...addQuestions.slice(index + 1),
      ];
      console.log(updatedItems);
      setAddQuestions(updatedItems);
    } else {
      const newData = { ...question };
      const newOptions = newData.options;
      const newOption = {
        id: newOptions.length,
        optionNumber: newOptions.length + 1,
        value: "",
      };
      newOptions.push(newOption);
      setOptions(newOptions);
      const index = addQuestions.findIndex(
        (item) => item.question_number === newData.question_number
      );
      const updatedItems = [
        ...addQuestions.slice(0, index),
        newData,
        ...addQuestions.slice(index + 1),
      ];
      setAddQuestions(updatedItems);
    }
  };

  const handleRemoveClick = (index) => {
    const newData = { ...question };
    const options = newData.options;
    const list = [...options];
    list.splice(index, 1);
    setOptions(list);
    newData.options = list;
    setQuestion(newData);
  };

  const handleRemoveDescriptiveAnswerClick = (index) => {
    const newData = { ...question };
    const options = newData.descriptiveAnswers;
    const list = [...options];
    list.splice(index, 1);
    setDescriptiveAnswers(list);
    newData.descriptiveAnswers = list;
    setQuestion(newData);
  };

  const handleChange = (e, options) => {
    e.preventDefault();

    let updatedQuestion;
    const index = e.target.id - 1;
    setOptions((s) => {
      const newArr = s.map((item, i) =>
        i === index ? { ...item, value: e.target.value } : item
      );
      updatedQuestion = { ...question, options: newArr };
      setQuestion(updatedQuestion);
      return newArr;
    });

    setAddQuestions((s) => {
      const updatedQuestions = s.map((q) =>
        q.question_number === question.question_number ? updatedQuestion : q
      );
      return updatedQuestions;
    });
  };

  const handleDescriptiveAnswerChange = (e, options) => {
    e.preventDefault();

    const index = e.target.id;
    let updatedQuestion;
    setDescriptiveAnswers((s) => {
      const newArr = s.map((item, i) => {
        if (parseInt(item.id) === parseInt(index) || item._id === index) {
          return {
            ...item,
            value: e.target.value,
          };
        }
        return item;
      });
      updatedQuestion = { ...question, descriptiveAnswers: newArr };
      setQuestion(updatedQuestion);
      return newArr;
    });
    setAddQuestions((s) => {
      const updatedQuestions = s.map((q) =>
        q.question_number === question.question_number ? updatedQuestion : q
      );
      return updatedQuestions;
    });
  };

  useEffect(() => {
    console.log("add questions------------->", addQuestions);
  }, [addQuestions]);

  const handleOptionChange = (event) => {
    console.log(event.target.id);
    const questionNumber = question.question_number;
    setSelectedOption(event.target.value);
    const answer = parseInt(event.target.id) - 1;
    setSelectedAnswer((prevSelectedAnswers) => ({
      ...prevSelectedAnswers,
      [questionNumber]: answer,
    }));
  };

  useEffect(() => {
    console.log("setSelectedAnswer-------------->", selectedAnswer);
  }, [selectedAnswer]);
  const handleChangeQuestion = (e) => {
    e.preventDefault();
    const updateQuestion = { ...question };
    let newQuestion = updateQuestion.question;
    newQuestion = e.target.value;
    console.log(newQuestion);
    updateQuestion.question = newQuestion;

    setQuestion(updateQuestion);
    const index = addQuestions.findIndex(
      (item) => item.question_number === updateQuestion.question_number
    );
    const updatedItems = [
      ...addQuestions.slice(0, index),
      updateQuestion,
      ...addQuestions.slice(index + 1),
    ];
    setAddQuestions(updatedItems);
  };

  const updateQuestion = (e) => {
    console.log("question-------->", question);
    const { questionType } = question;
    if (question.question === null) {
      toast.error("Kindly add question");
      return false;
    }
    if (options.length === 0 && questionType !== "descriptiveQuestion") {
      toast.error("Kindly add choices");
      return false;
    }
    if (
      question.descriptiveAnswers.length === 0 &&
      questionType === "descriptiveQuestion"
    ) {
      toast.error("Kindly add options");
      return false;
    }
    if (selectedAnswer === null && questionType !== "descriptiveQuestion") {
      toast.error("Kindly select the answer.");
      return false;
    }
    let updateQuestion = question;
    const questionNumber = updateQuestion.question_number;
    let updateOptions = updateQuestion.options;
    updateOptions = options;
    console.log("updateQuestion----------------->", updateOptions);
    console.log(
      "updateQuestion----------------->",
      updateQuestion.descriptiveAnswers
    );
    if (descriptiveAnswers.length > 0) {
      updateQuestion.descriptiveAnswers = descriptiveAnswers;
    }

    console.log("updateQuestion----------------->", updateQuestion);
    const answer = selectedAnswer[questionNumber];
    console.log(answer);
    setAnswers((prevAnswers) => ({
      ...prevAnswers,
      [questionNumber]: answer,
    }));
    // setSelectedAnswer({});
    toast.success("Question Submitted Successfully");
  };

  const handleSave = async () => {
    try {
      if (addQuestions.length === 0) {
        toast.error("Kindly add Questions");
        return false;
      }
      if (Object.keys(answers).length === 0) {
        toast.error("Kindly add Answers");
        return false;
      }
      const body = {
        quizId: quizId,
        name: quiz.name,
        questions: addQuestions,
        answers: answers,
        descriptiveAnswers: descriptiveAnswers,
        isTabSwiching: tabSwitchings,
        screenshotTime: screenShotTime,
        attemptsOfQuiz: numberofAttempts,
      };
      console.log("body---------->", body);
      const quizData = await editQuiz(body).unwrap();
      toast.success(quizData.message);
      setTemplateModal(false);
      setPublishModal(true);
    } catch (error) {
      console.log(error);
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
      console.log(error);
      toast.error(error.data.message);
    }
  };

  const handleScreenshotTime = (e) => {
    const time = e.target.value * 60000;
    setScreenShotTime(time);
  };

  const handleAttempt = (e) => {
    setNumberOfAttempts(e.target.value);
  };

  useEffect(() => {
    setShowSIdebar(false);
  }, []);

  const isMobileSize = window.innerWidth <= 450;

  return (
    <div className="w-screen">
      {quiz != null ? (
        <>
          {isMobileSize ? (
            <MobileQuizTopBar
              setTemplateModal={setTemplateModal}
              quizName={quizName !== null ? quizName : quiz.name}
              setShowSIdebar={setShowSIdebar}
              onChange={onChange}
              handleScreenshotTime={handleScreenshotTime}
              handleAttempt={handleAttempt}
            />
          ) : (
            <QuizTopBar
              setTemplateModal={setTemplateModal}
              quizName={quizName !== null ? quizName : quiz.name}
              setShowSIdebar={setShowSIdebar}
            />
          )}
          <div className="flex flex-row h-[91.4vh]">
            <div className="w-[20%]  border-r-[1px] border-r-gray py-[2%]">
              <div className="px-[7%]">
                <button className="bg-violet w-full text-white py-[2%] rounded-md">
                  <div
                    className="flex flex-row justify-between px-[3%] py-[1.5%]"
                    onClick={() => setShowModal(true)}
                  >
                    <p className=" text-white font-bold">Add new question</p>
                    <BiPlus className="mt-[1.5%] font-bold" />
                  </div>
                </button>
              </div>
              <div className="overflow-y-auto h-[75vh]">
                {addQuestions.map((questions, i) => (
                  <div
                    className="flex flex-row justify-left py-2 pl-[6%] pr-[4%] hover:bg-input my-4  "
                    onClick={() => handleQuestion(questions, i)}
                  >
                    <img
                      src={
                        questions.questionType === "mcqs"
                          ? MCQS
                          : questions.questionType === "yes/no"
                          ? Yes
                          : questions.questionType === "descriptiveQuestion"
                          ? Check
                          : Blanks
                      }
                      className="w-[40px] h-[40px] mt-2 mx-2 border-2"
                    />
                    <p className="text-[15px] mt-[2%] text-tableText w-[90%]">
                      {questions.question.substring(0, 50)}...
                    </p>
                    <Dropdown
                      menu={{
                        items,
                      }}
                      placement="bottomRight"
                      arrow
                    >
                      <CiMenuKebab className="w-[40px] h-[25px] mt-2 ml-[25%]" />
                    </Dropdown>
                  </div>
                ))}
              </div>
              {showModal ? (
                <QuestionModal
                  setShowModal={setShowModal}
                  questionOption={questionOption}
                  setQuestionType={setQuestionType}
                  questionType={questionType}
                  handleAddQuestion={handleAddQuestion}
                />
              ) : null}
            </div>
            <div className=" bg-input w-[60%] py-[4%] px-[4%]">
              {addQuestions.length > 0 && question !== null ? (
                <div className=" bg-white px-[10%] py-[4%] border-[1px] border-slate-300 rounded-lg">
                  <div className="flex flex-row justify-between">
                    <p className="font-medium font-poppins text-[21px] text-tableText">
                      {question.questionType === "mcqs"
                        ? "Multiple Choice"
                        : question.questionType === "descriptiveQuestion"
                        ? "Descriptive Question"
                        : question.questionType === "yes/no"
                        ? "Yes/No"
                        : "Fill in the Blanks"}
                    </p>
                    <button
                      className=" bg-violet text-white w-[30%] py-2 rounded-md"
                      onClick={updateQuestion}
                    >
                      Submit Question
                    </button>
                  </div>
                  <div className="px-[6%] bg-white w-full border-[1px] border-slate-300 my-[5%] rounded-md py-[3%]">
                    <div className="flex flex-row justify-between">
                      <div>
                        <input
                          onChange={handleChangeQuestion}
                          placeholder={
                            question.question !== ""
                              ? question.question
                              : "Write a Question here...."
                          }
                          value={question.question}
                          className=" border-[1px] my-[1%] rounded-lg p-2 w-[90%] focus:border-none active:border-none text-[23px] "
                          size="40"
                        />
                      </div>
                    </div>
                    <div className="my-2">
                      <>
                        {question?.descriptiveAnswers.map((item, i) => {
                          console.log("item----------------->", item);
                          return (
                            <div className="flex flex-row">
                              <input
                                onChange={(e) =>
                                  handleDescriptiveAnswerChange(e, options)
                                }
                                id={item.id !== undefined ? item.id : item._id}
                                placeholder={`Answer ${i + 1}`}
                                value={item?.value}
                                className="border-t-[2px] font-poppins text-heading border-l-[2px] border-b-[2px] my-[1%] rounded-l-lg sm:p-1 md:p-2 w-[80%] border-lightGray"
                                size="40"
                              />
                              <div
                                className=" border-2 border-lightGray sm:w-[20%] md:w-[7%] rounded-r-lg sm:px-2 md:px-3 sm:py-3 md:py-2 sm:h-[100%] md:h-[20%] mt-[1%] cursor-pointer"
                                onClick={() =>
                                  handleRemoveDescriptiveAnswerClick(i)
                                }
                              >
                                X
                              </div>
                            </div>
                          );
                        })}
                      </>
                      {question.options.map((item, i) => {
                        return (
                          <div className="flex flex-row">
                            <>
                              <input
                                id={item.optionNumber}
                                type="radio"
                                value={item.value}
                                checked={
                                  selectedAnswer[question.question_number] === i
                                }
                                onChange={handleOptionChange}
                                className="w-4 h-4 my-5 mx-3 text-blue-600 bg-gray-100 border-gray-300 focus:ring-0 outline-none dark:bg-gray-700 dark:border-gray-600"
                              />

                              {question.questionType !== "yes/no" ? (
                                <>
                                  <input
                                    onChange={(e) => handleChange(e, options)}
                                    id={item.optionNumber}
                                    placeholder={`Option ${i + 1}`}
                                    value={item?.value}
                                    className="border-t-[2px] font-poppins text-heading border-l-[2px] border-b-[2px] my-[1%] rounded-l-lg sm:p-1 md:p-2 w-[80%] border-lightGray"
                                    size="40"
                                  />
                                  <div
                                    className=" border-2 border-lightGray sm:w-[20%] md:w-[7%] rounded-r-lg sm:px-2 md:px-3 sm:py-3 md:py-2 sm:h-[100%] md:h-[20%] mt-[1%] cursor-pointer"
                                    onClick={() => handleRemoveClick(i)}
                                  >
                                    X
                                  </div>
                                </>
                              ) : (
                                <input
                                  onChange={(e) => handleChange(e, options)}
                                  id={item.id}
                                  value={item?.value}
                                  className="border-[2px] my-[1%] rounded-md sm:p-1 md:p-2 w-[80%] border-lightGray"
                                  size="40"
                                />
                              )}
                            </>
                          </div>
                        );
                      })}
                    </div>
                    <button
                      onClick={addInput}
                      className="bg-white text-violet underline font-bold w-[20%] py-2 rounded-md"
                    >
                      {question.questionType === "mcqs"
                        ? "Add choices"
                        : question.questionType === "descriptiveQuestion"
                        ? "Add Answer"
                        : question.questionType === "yes/no"
                        ? "Add choices"
                        : "Add Blanks"}
                    </button>
                  </div>
                </div>
              ) : null}
            </div>
            <div className="w-[20%] border-l-[1px] border-l-gray py-[2%]">
              <div className="px-[5%] border-b-[1px] pb-[5%] border-slate-300 py-[2%]">
                <p className=" font-bold tracking-wider">Settings</p>
                <div className="flex flex-row justify-between my-[3%]">
                  <p>Tab Switching</p>
                  <Switch defaultChecked onChange={onChange} />
                </div>
                <div className="flex flex-row justify-between my-[5%]">
                  <p>Screenshot Timer</p>
                  <select
                    className="bg-gray-50 border border-gray-300 text-black text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-[40%] p-1 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
                    onChange={(e) => handleScreenshotTime(e)}
                  >
                    <option selected>Choose time </option>
                    <option value="1">1 min</option>
                    <option value="3">3 min</option>
                    <option value="5">5 min</option>
                    <option value="10">10 min</option>
                  </select>
                </div>
                <div className="flex flex-row justify-between my-[5%]">
                  <p>Number of attempts </p>
                  <select
                    className="bg-gray-50 border border-gray-300 text-black text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-[40%] p-1 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-black dark:focus:ring-blue-500 dark:focus:border-blue-500"
                    onChange={(e) => handleAttempt(e)}
                  >
                    <option selected>Choose attempts </option>
                    <option value="1">1 </option>
                    <option value="3">3 </option>
                    <option value="5">5 </option>
                    <option value="10">10 </option>
                  </select>
                </div>
              </div>
            </div>
            <Modal title="" open={deleteModal} footer={null}>
              <DeleteQuizModal
                setDeleteModal={setDeleteModal}
                handleDeleteQuestion={handleDeleteQuestion}
                selectIndex={selectIndex}
              />
            </Modal>
            <Modal title="" open={templateModal} footer={null} closable={false}>
              <SaveModal
                setTemplateModal={setTemplateModal}
                handleSave={handleSave}
              />
            </Modal>
            <Modal title="" open={publishModal} footer={null} closable={false}>
              <PublishModal
                setPublishModal={setPublishModal}
                handlePublishQuiz={handlePublishQuiz}
              />
            </Modal>
            <Modal title="" open={shareModel} footer={null}>
              <ShareExam setShareModel={setShareModel} quizId={quizId} />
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
        </>
      ) : (
        <div className="flex flex-col items-center justify-center w-screen h-screen">
          <Spinner />
        </div>
      )}
    </div>
  );
};

export default EditQuiz;
