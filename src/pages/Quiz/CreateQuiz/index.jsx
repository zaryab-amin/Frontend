import React, { useEffect, useState } from "react";
import QuizTopBar from "../../../components/TopBar/QuizTopBar";
import { BiPlus } from "react-icons/bi";
import { Dropdown, Modal, Switch } from "antd";
import { BsThreeDots } from "react-icons/bs";
import MCQS from "../../../assets/assets/Dropdown icons/mcqs.png";
import Check from "../../../assets/assets/Dropdown icons/checkbox.png";
import Yes from "../../../assets/assets/Dropdown icons/yes.png";
import Blanks from "../../../assets/assets/Dropdown icons/blanks.png";
import Delete from "../../../assets/assets/Menu icons/delete.png";
import DeleteQuizModal from "./DeleteModal";
import { useCreateQuizMutation } from "../../../features/quizes/createQuizApiSlice";
import { usePublishQuizMutation } from "../../../features/quizes/publishQuizApiSlice";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import ShareExam from "../../Home/components/shareExam";
import PublishModal from "./PublishModal";
import SaveModal from "./SaveModal";
import QuestionModal from "./QuestionModal";
import MobileQuizTopBar from "../../../components/TopBar/MobileQuizTopBar";

const CreateQuiz = ({ quizName, setShowSIdebar }) => {
  const [answers, setAnswers] = useState({});
  const [options, setOptions] = useState([]);
  const [descriptiveAnswers, setDescriptiveAnswers] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [questionType, setQuestionType] = useState("mcqs");
  const [question, setQuestion] = useState(null);
  const [selectIndex, setSelectIndex] = useState(null);
  const [addQuestions, setAddQuestions] = useState([]);
  const [deleteModal, setDeleteModal] = useState(false);
  const [publishModal, setPublishModal] = useState(false);
  const [templateModal, setTemplateModal] = useState(false);
  const [selectedOption, setSelectedOption] = useState("");
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [quizType, setQuizType] = useState("Free");
  const [price, setPrice] = useState(0);
  const [quizId, setQuizId] = useState(null);
  const [shareModel, setShareModel] = useState(false);
  const [tabSwitchings, setTabSwitchings] = useState(true);
  const [screenShotTime, setScreenShotTime] = useState(60000);
  const [numberofAttempts, setNumberOfAttempts] = useState(3);
  const [selectedAnswers, setSelectedAnswers] = useState({});
  const [activeTab, setActiveTab] = useState(0);

  const handleTabClick = (index) => {
    setActiveTab(index);
  };

  const [createQuiz, { isLoading }] = useCreateQuizMutation();
  const [publishQuiz, { isLoading: publishQuizLoading }] =
    usePublishQuizMutation();

  const handleOptionChange = (event) => {
    const questionNumber = question.question_number;
    const answer = parseInt(event.target.id) - 1;
    setSelectedAnswers((prevSelectedAnswers) => ({
      ...prevSelectedAnswers,
      [questionNumber]: answer,
    }));
  };

  useEffect(() => {
    setShowSIdebar(false);
  }, []);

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

  const handleDeleteQuestion = (index) => {
    const list = [...addQuestions];
    list.splice(index, 1);
    setAddQuestions(list);
    setQuestion(null);
    setDeleteModal(false);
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
      if (descriptiveAnswers.length >= 5) {
        toast.error(
          "You have reached maximum limit to add choices in this type of question."
        );
        return false;
      }
      const newData = { ...question };
      const newAnswers = newData.descriptiveAnswers;
      const newAnswer = {
        id: descriptiveAnswers.length,
        answerNumber: descriptiveAnswers.length + 1,
        value: "",
      };
      newAnswers.push(newAnswer);
      setDescriptiveAnswers(newAnswers);
      const index = addQuestions.findIndex(
        (item) => item.question_number === newData.question_number
      );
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
        id: options.length,
        optionNumber: options.length + 1,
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
      console.log(updatedItems);
      setAddQuestions(updatedItems);
    }
  };

  //index questions

  useEffect(() => {
    const data = addQuestions.map((question, index) => {
      question.question_number = index + 1;
      return question;
    });
    console.log(addQuestions);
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

  // indexing options
  useEffect(() => {
    const data = options.map((option, index) => {
      option.optionNumber = index + 1;
      return option;
    });
  }, [options]);

  const handleAddQuestion = (questionType) => {
    if (questionType === "yes/no") {
      setAddQuestions((s) => {
        return [
          ...s,
          {
            question_number: s.length + 1,
            question: null,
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
            question: null,
            questionType: questionType,
            options: [],
            descriptiveAnswers: [],
          },
        ];
      });
    }
  };

  const handleChange = (e, options) => {
    e.preventDefault();

    const index = e.target.id;
    setOptions((s) => {
      const newArr = s.slice();
      newArr[index].value = e.target.value;
      return newArr;
    });
  };

  const handleDescriptiveAnswerChange = (e, options) => {
    e.preventDefault();

    const index = e.target.id;
    setDescriptiveAnswers((s) => {
      const newArr = s.slice();
      newArr[index].value = e.target.value;
      return newArr;
    });
  };

  const updateQuestion = (e) => {
    // console.log("question update---------->", question);
    const { questionType } = question;
    if (question.question === null) {
      toast.error("Kindly add a question");
      return false;
    }
    if (options.length === 0 && questionType !== "descriptiveQuestion") {
      toast.error("Kindly add options");
      return false;
    }
    if (
      descriptiveAnswers.length === 0 &&
      questionType === "descriptiveQuestion"
    ) {
      toast.error("Kindly add options");
      return false;
    }
    if (
      selectedAnswers[question.question_number] === undefined &&
      questionType !== "descriptiveQuestion"
    ) {
      toast.error("Kindly select an answer");
      return false;
    }

    const updatedQuestion = { ...question };
    const questionNumber = updatedQuestion.question_number;
    updatedQuestion.options = options;
    updateQuestion.descriptiveAnswers = descriptiveAnswers;

    console.log(updatedQuestion);

    const answer = selectedAnswers[questionNumber];
    setAnswers((prevAnswers) => ({
      ...prevAnswers,
      [questionNumber]: answer,
    }));

    setSelectedAnswer(null);
    toast.success("Question submitted successfully");
  };

  const handleChangeQuestion = (e) => {
    e.preventDefault();
    const updateQuestion = question;
    updateQuestion.question = e.target.value;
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
    setSelectedOption("");
  };

  const onChange = (checked) => {
    setTabSwitchings(checked);
  };

  const handleQuestion = (question, index) => {
    setQuestion(question);
    setSelectIndex(index);
    setActiveTab(activeTab + 1);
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
        name: quizName,
        questions: addQuestions,
        answers: answers,
        isTabSwiching: tabSwitchings,
        screenshotTime: screenShotTime,
        attemptsOfQuiz: parseInt(numberofAttempts),
        quizType,
        quizPrice: parseInt(price),
      };
      console.log("body------------>", body);
      const quizData = await createQuiz(body).unwrap();
      toast.success(quizData.message);
      setQuizId(quizData.data.quizId);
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

  const isMobileSize = window.innerWidth <= 450;

  const tabsData = [
    {
      label: "Add Question",
      content: (
        <div className="w-full border-r-[1px] border-r-gray py-[2%] my-3 bg-inputBg">
          <div className="px-[7%]">
            <button className="bg-violet w-full text-white py-[3%] px-3 rounded-md">
              <div
                className="flex flex-row justify-between px-[3%] py-[1.5%]"
                onClick={() => setShowModal(true)}
              >
                <p className=" text-white font-semibold font-poppins text-[16px] ">
                  Add new Question Type
                </p>
                <BiPlus className="mt-[1.5%] font-bold" />
              </div>
            </button>
          </div>
          <div className="overflow-y-auto h-[75vh]">
            {addQuestions.map((questions, i) => (
              <div
                className="flex flex-row sm:justify-center items-center md:justify-left py-2 sm:pl-[2%] md:pl-[6%] pr-[4%] hover:bg-input my-4  "
                onClick={() => handleQuestion(questions, i)}
              >
                <img
                  src={
                    questions.questionType === "mcqs"
                      ? MCQS
                      : questions.questionType === "yes/no"
                      ? Yes
                      : questions.questionType === "descriptiveQuestion"
                      ? Blanks
                      : Check
                  }
                  className="w-[40px] h-[40px] mt-2 mx-2 border-2"
                />
                <p className="sm:text-[12px] md:text-[15px] mt-[2%] text-tableText font-poppins sm:w-[70%] md:w-[90%]">
                  {questions.question?.substring(0, 50)}...
                </p>
                <Dropdown
                  menu={{
                    items,
                  }}
                  placement="bottomRight"
                  trigger={["hover"]}
                  arrow
                >
                  <BsThreeDots className="w-[40px] h-[25px] mt-2 ml-[25%]" />
                </Dropdown>
              </div>
            ))}
          </div>
        </div>
      ),
    },
    {
      label: "Edit Question",
      content: (
        <div className=" bg-inputBg h-screen sm:w-full md:w-[60%] py-[10%] px-[4%]">
          {addQuestions.length > 0 && question !== null ? (
            <div className=" bg-white px-[10%] py-[4%] border-[1px] border-slate-300 rounded-md">
              <div className="flex flex-row justify-between">
                <p className="font-medium font-poppins sm:text-[12px] md:text-[18px]  text-heading">
                  {question.questionType === "mcqs"
                    ? "Multiple Choice"
                    : question.questionType === "checkboxes"
                    ? "Checkbox"
                    : question.questionType === "yes/no"
                    ? "Yes/No"
                    : "Fill in the Blanks"}
                </p>
                <button
                  className="bg-violet text-white font-poppins font-semibold sm:text-[10px] md:text-[16px] sm:w-[50%] md:w-[25%]   sm:py-1 md:py-3 rounded-md transition-colors duration-300 hover:bg-purple-600 hover:text-gray-100 transform hover:scale-105"
                  onClick={updateQuestion}
                >
                  Submit Question
                </button>
              </div>
              <div className="px-[6%] bg-white w-full border-[1px] border-slate-300 my-[5%] rounded-md py-[3%]">
                <p className="mb-[5%] font-poppins font-bold text-cardText sm:text-[12px] md:text-[25px] ">
                  Add your question here
                </p>
                <div className="flex flex-row justify-between">
                  <div>
                    <p className="my-[1%] font-poppins text-heading font-bold sm:text-[12px] md:text-[20px] ">
                      Question {question.question_number}
                    </p>
                    <input
                      onChange={handleChangeQuestion}
                      placeholder="Write a Question here...."
                      className="my-[1%] rounded-md p-2 w-[90%] focus:border-none active:border-none md:text-[23px] text-[14px] font-poppins"
                      size="40"
                      value={
                        question && question.question !== null
                          ? question.question
                          : ""
                      }
                    />
                  </div>
                </div>
                <div className="my-2">
                  {question.options.map((item, i) => {
                    return (
                      <div className="flex flex-row">
                        <input
                          id={item.optionNumber}
                          type="radio"
                          value={item.value}
                          checked={
                            selectedOption === item.value ||
                            (selectedAnswers[question.question_number] ??
                              -1) === item.id
                          }
                          onChange={handleOptionChange}
                          className="w-4 h-4 my-5 mx-3 text-blue-600 bg-gray-100 border-gray-300 focus:ring-0 outline-none dark:bg-gray-700 dark:border-gray-600"
                        />

                        {question.questionType !== "yes/no" ? (
                          <>
                            <input
                              onChange={(e) => handleChange(e, options)}
                              id={item.id}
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
                      </div>
                    );
                  })}
                </div>
                {question.questionType !== "yes/no" && (
                  <button
                    onClick={addInput}
                    className="bg-white text-violet underline font-bold font-poppins sm:w-[50%] md:w-[20%] py-2 rounded-md sm:text-[12px] md:text-[15px]"
                  >
                    Add Choices
                  </button>
                )}
              </div>
            </div>
          ) : null}
        </div>
      ),
    },
  ];

  return (
    <div className="w-screen">
      {isMobileSize ? (
        <MobileQuizTopBar
          setTemplateModal={setTemplateModal}
          quizName={quizName}
          setShowSIdebar={setShowSIdebar}
          onChange={onChange}
          handleScreenshotTime={handleScreenshotTime}
          handleAttempt={handleAttempt}
        />
      ) : (
        <QuizTopBar
          setTemplateModal={setTemplateModal}
          quizName={quizName}
          setShowSIdebar={setShowSIdebar}
        />
      )}

      <div className="tabs sm:block md:hidden bg-inputBg">
        <ul className="flex">
          {tabsData.map((tab, index) => (
            <li
              className={`-mb-px mr-1 ${
                activeTab === index ? "border-b-2 border-blue-500" : ""
              }`}
              key={index}
            >
              <a
                href="#"
                className={`tab-link inline-block py-4 px-4 ${
                  activeTab === index
                    ? "text-blue-500 font-semibold"
                    : "text-gray-500 hover:text-blue-500"
                }`}
                onClick={() => handleTabClick(index)}
              >
                {tab.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="tab-content">
          {tabsData.map((tab, index) => (
            <div
              className={`tab-panel ${
                activeTab === index ? "block" : "hidden"
              }`}
              key={index}
            >
              {tab.content}
            </div>
          ))}
        </div>
      </div>
      <div className="sm:hidden md:flex flex-row h-[91.4vh]">
        <div className="md:w-[20%] w-[30%] border-r-[1px] border-r-gray py-[2%]">
          <div className="px-[7%]">
            <button className="bg-violet w-full text-white py-[3%] px-3 rounded-md">
              <div
                className="flex flex-row justify-between px-[3%] py-[1.5%]"
                onClick={() => setShowModal(true)}
              >
                <p className=" text-white font-semibold font-poppins md:text-[16px] text-[10px]">
                  Add new Question Type
                </p>
                <BiPlus className="mt-[1.5%] font-bold" />
              </div>
            </button>
          </div>
          <div className="overflow-y-auto h-[75vh]">
            {addQuestions.map((questions, i) => (
              <div
                className="flex sm:flex-col md:flex-row sm:justify-center items-center md:justify-left py-2 sm:pl-[2%] md:pl-[6%] pr-[4%] hover:bg-input my-4  "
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
                <p className="sm:text-[12px] md:text-[15px] mt-[2%] text-tableText font-poppins sm:w-[70%] md:w-[90%]">
                  {questions.question?.substring(0, 50)}...
                </p>
                <Dropdown
                  menu={{
                    items,
                  }}
                  placement="bottomRight"
                  arrow
                >
                  <BsThreeDots className="w-[40px] h-[25px] mt-2 ml-[25%]" />
                </Dropdown>
              </div>
            ))}
          </div>
        </div>
        <div className=" bg-inputBg sm:w-full md:w-[60%] lg:py-[4%] px-[4%]">
          {addQuestions.length > 0 && question !== null ? (
            <div className=" bg-white px-[10%] py-[4%] border-[1px] border-slate-300 rounded-md">
              <div className="flex flex-row justify-between">
                <p className="font-medium font-poppins sm:text-[12px] md:text-[18px]  text-heading">
                  {question.questionType === "mcqs"
                    ? "Multiple Choice"
                    : question.questionType === "descriptiveQuestion"
                    ? "Descriptive Question"
                    : question.questionType === "yes/no"
                    ? "Yes/No"
                    : "Fill in the Blanks"}
                </p>
                <button
                  className="bg-violet text-white font-poppins font-semibold sm:text-[10px] md:text-[16px] sm:w-[50%] md:w-[25%]   sm:py-1 md:py-3 rounded-md transition-colors duration-300 hover:bg-purple-600 hover:text-gray-100 transform hover:scale-105"
                  onClick={updateQuestion}
                >
                  Submit Question
                </button>
              </div>
              <div className="px-[6%] bg-white w-full border-[1px] border-slate-300 my-[5%] rounded-md py-[3%]">
                {/* <p className="mb-[5%] font-poppins font-bold text-cardText sm:text-[12px] md:text-[25px] ">
                  Add your question here
                </p> */}
                <div className="flex flex-row justify-between">
                  <div>
                    <p className="my-[1%] font-poppins text-heading font-bold sm:text-[12px] md:text-[20px] ">
                      Question {question.question_number}
                    </p>
                    <input
                      onChange={handleChangeQuestion}
                      placeholder="Write a Question here...."
                      className="my-[1%] border-[1px] border-slate-300 rounded-md p-2 w-[90%] focus:border-none active:border-none md:text-[23px] text-[14px] font-poppins"
                      size="40"
                      value={
                        question && question.question !== null
                          ? question.question
                          : ""
                      }
                    />
                  </div>
                </div>
                <div className="my-2">
                  <>
                    {question?.descriptiveAnswers.map((item, i) => (
                      <div className="flex flex-row">
                        <input
                          onChange={(e) =>
                            handleDescriptiveAnswerChange(e, options)
                          }
                          id={item.id}
                          placeholder={`Answer ${i + 1}`}
                          value={item?.value}
                          className="border-t-[2px] font-poppins text-heading border-l-[2px] border-b-[2px] my-[1%] rounded-l-lg sm:p-1 md:p-2 w-[80%] border-lightGray"
                          size="40"
                        />
                        <div
                          className=" border-2 border-lightGray sm:w-[20%] md:w-[7%] rounded-r-lg sm:px-2 md:px-3 sm:py-3 md:py-2 sm:h-[100%] md:h-[20%] mt-[1%] cursor-pointer"
                          onClick={() => handleRemoveDescriptiveAnswerClick(i)}
                        >
                          X
                        </div>
                      </div>
                    ))}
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
                              (selectedAnswers[question.question_number] ??
                                -1) === item.id
                            }
                            onChange={handleOptionChange}
                            className="w-4 h-4 my-5 mx-3 text-blue-600 bg-gray-100 border-gray-300 focus:ring-0 outline-none dark:bg-gray-700 dark:border-gray-600"
                          />

                          {question.questionType !== "yes/no" ? (
                            <>
                              <input
                                onChange={(e) => handleChange(e, options)}
                                id={item.id}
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
                {question.questionType !== "yes/no" && (
                  <button
                    onClick={addInput}
                    className="bg-white text-violet underline font-bold font-poppins sm:w-[50%] md:w-[20%] py-2 rounded-md sm:text-[12px] md:text-[15px]"
                  >
                    Add Choices
                  </button>
                )}
              </div>
            </div>
          ) : null}
        </div>
        <div className="w-[25%] border-l-[1px] border-l-gray py-[2%] sm:hidden md:block">
          <div className="px-[5%]  pb-[5%] border-slate-300 py-[2%]">
            <p className=" font-bold tracking-wider text-heading text-[20px] font-poppins mb-[10%]">
              Settings
            </p>
            <div className="flex sm:flex-col md:flex-row justify-between ">
              <div className="flex justify-between my-[5%] w-[100%]">
                <p className="font-poppins text-heading w-[90%] mt-2">
                  Quiz Type
                </p>
                <div className="flex sm:flex-col md:flex-row sm:w-[700px] md:w-[490px] lg:w-[500px] xl:w-[700px] ">
                  <div
                    className={`border-[1px] rounded-md px-3 py-2  w-[40%] bg-white ${
                      quizType === "Free" ? "border-violet" : "border-lightGray"
                    }`}
                  >
                    <label className="flex items-center">
                      <input
                        type="radio"
                        className="form-radio mr-2 appearance-none w-4 h-4 border-[1px] rounded-full checked:bg-violet"
                        checked={quizType === "Free"}
                        onChange={() => setQuizType("Free")}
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
                    className={`border-[1px] rounded-md px-3 py-2 w-[80%] sm:mx-0 md:mx-2  bg-white ${
                      quizType === "Premium"
                        ? "border-violet"
                        : "border-lightGray"
                    }`}
                  >
                    <label className="flex items-center">
                      <input
                        type="radio"
                        className="form-radio mr-2 appearance-none w-4 h-4 border-[1px] rounded-full checked:bg-violet"
                        checked={quizType === "Premium"}
                        onChange={() => setQuizType("Premium")}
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
            </div>
            {quizType !== "Free" && (
              <div className="flex  justify-between my-[5%] w-[100%]">
                <p className="font-poppins text-heading w-[60%]">Quiz Price</p>
                <div class="relative flex w-[40%]">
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
                    required
                    step="0.01"
                    class="h-[42px] w-[100%] bg-white border-[1px] font-poppins border-lightGray focus:border-lightGray rounded-md pl-12"
                    onChange={(e) => setPrice(e.target.value)}
                  />
                </div>
              </div>
            )}
            <div className="flex flex-row justify-between my-[3%]">
              <p className="font-poppins text-heading">Tab Switching</p>
              <Switch defaultChecked onChange={onChange} />
            </div>
            <div className="flex flex-row justify-between my-[5%]">
              <p className="font-poppins text-heading mt-3">Screenshot Timer</p>
              <div className="relative w-[40%]">
                <select
                  className="appearance-none bg-white h-[44px] border-[1px] border-lightGray text-black text-sm rounded-md focus:ring-blue-500 focus:border-blue-500 block w-[100%] py-3 pr-8 pl-2 mr-[10%] dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-black dark:focus:ring-blue-500 dark:focus:border-blue-500"
                  onChange={(e) => handleScreenshotTime(e)}
                >
                  <option selected>Choose time </option>
                  <option value="1" className="text-heading">
                    1 min
                  </option>
                  <option value="3" className="text-heading">
                    3 min
                  </option>
                  <option value="5" className="text-heading">
                    5 min
                  </option>
                  <option value="10" className="text-heading">
                    10 min
                  </option>
                </select>

                <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-700">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="16"
                    height="16"
                    fill="currentColor"
                    class="bi bi-chevron-down"
                    viewBox="0 0 16 16"
                  >
                    {" "}
                    <path
                      fill-rule="evenodd"
                      d="M1.646 4.646a.5.5 0 0 1 .708 0L8 10.293l5.646-5.647a.5.5 0 0 1 .708.708l-6 6a.5.5 0 0 1-.708 0l-6-6a.5.5 0 0 1 0-.708z"
                    />{" "}
                  </svg>
                </div>
              </div>
            </div>
            <div className="flex flex-row justify-between my-[5%]">
              <p className="font-poppins text-heading mt-2">
                Number of attempts{" "}
              </p>
              <div className="relative ">
                <select
                  className="appearance-none bg-white h-[44px] border-[1px] border-lightGray text-black text-sm rounded-md focus:ring-blue-500 focus:border-blue-500 block w-full py-3 pr-8 pl-4 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-black dark:focus:ring-blue-500 dark:focus:border-blue-500"
                  onChange={(e) => handleAttempt(e)}
                >
                  <option selected>Choose attempts </option>
                  <option value="1" className="text-heading">
                    1{" "}
                  </option>
                  <option value="3" className="text-heading">
                    3{" "}
                  </option>
                  <option value="5" className="text-heading">
                    5{" "}
                  </option>
                  <option value="10" className="text-heading">
                    10{" "}
                  </option>
                </select>

                <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-700">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="16"
                    height="16"
                    fill="currentColor"
                    class="bi bi-chevron-down"
                    viewBox="0 0 16 16"
                  >
                    {" "}
                    <path
                      fill-rule="evenodd"
                      d="M1.646 4.646a.5.5 0 0 1 .708 0L8 10.293l5.646-5.647a.5.5 0 0 1 .708.708l-6 6a.5.5 0 0 1-.708 0l-6-6a.5.5 0 0 1 0-.708z"
                    />{" "}
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>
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
      <Modal title="" open={deleteModal} footer={null} className="custom-modal">
        <DeleteQuizModal
          setDeleteModal={setDeleteModal}
          handleDeleteQuestion={handleDeleteQuestion}
          selectIndex={selectIndex}
        />
      </Modal>
      <Modal title="" open={shareModel} footer={null} closable={false}>
        <ShareExam setShareModel={setShareModel} quizId={quizId} />
      </Modal>
      <Modal
        title=""
        open={templateModal}
        footer={null}
        closable={false}
        className="custom-modal"
      >
        <SaveModal
          setTemplateModal={setTemplateModal}
          isLoading={isLoading}
          handleSave={handleSave}
        />
      </Modal>
      <Modal
        title=""
        open={publishModal}
        footer={null}
        closable={false}
        className="publish-modal"
      >
        <PublishModal
          setPublishModal={setPublishModal}
          isLoading={publishQuizLoading}
          handlePublishQuiz={handlePublishQuiz}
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

export default CreateQuiz;
