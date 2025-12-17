import React, { useEffect, useState } from "react";
import QuizTopBar from "../../../components/TopBar/QuizTopBar";
import { useNavigate, useParams } from "react-router-dom";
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
import QuestionModal from "../../Quiz/CreateQuiz/QuestionModal";
import DeleteQuizModal from "../../Quiz/CreateQuiz/DeleteModal";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useGetTemplateByIdQuery } from "../../../features/templates/getTemplateByIdApiSlice";
import { useEditTemplateMutation } from "../../../features/templates/editTemplateApiSlice";
import EditModal from "./modals/editModal";
import Spinner from "../../../components/Others/Spinner";

const EditTemplate = ({ quizName, ...rest }) => {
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
  ];
  const [templateModal, setTemplateModal] = useState(false);
  const [template, setTemplate] = useState(null);
  const [addQuestions, setAddQuestions] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [questionType, setQuestionType] = useState("mcqs");
  const [question, setQuestion] = useState(null);
  const [selectIndex, setSelectIndex] = useState(null);
  const [deleteModal, setDeleteModal] = useState(false);
  const [selectedOption, setSelectedOption] = useState("");
  const [answers, setAnswers] = useState({});
  const [options, setOptions] = useState([]);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [tabSwitchings, setTabSwitchings] = useState(true);
  const [screenShotTime, setScreenShotTime] = useState(60000);
  const [numberofAttempts, setNumberOfAttempts] = useState(3);

  const [editTemplate] = useEditTemplateMutation();

  const navigate = useNavigate();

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
  const { templateId } = useParams();

  const { data, isLoading, isSuccess, isError, error } =
    useGetTemplateByIdQuery(templateId);

  useEffect(() => {
    if (data) {
      setTemplate(data.data);
      setAddQuestions(data.data.questions);
    }
  }, [data]);

  const handleQuestion = (question, index) => {
    setQuestion(question);
    setSelectIndex(index);
  };

  useEffect(() => {
    if (question !== null) {
      const newData = { ...question };
      const options = newData.options;
      setOptions(options);
    }
  }, [question]);

  const handleAddQuestion = (questionType) => {
    setAddQuestions((s) => {
      return [
        ...s,
        {
          question_number: s.length + 1,
          question: "Write a question here",
          questionType: questionType,
          options: [],
        },
      ];
    });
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
    if (options.length >= 4) {
      alert("You have reached maximum limit to add options");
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

  const handleChange = (e, options) => {
    e.preventDefault();

    const index = e.target.id;
    setOptions((s) => {
      const newArr = s.slice();
      newArr[index].value = e.target.value;
      return newArr;
    });
  };

  const handleOptionChange = (event) => {
    setSelectedOption(event.target.value);
    setSelectedAnswer(event.target.id);
  };

  const handleChangeQuestion = (e) => {
    e.preventDefault();
    const updateQuestion = { ...question };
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
  };

  const updateQuestion = (e) => {
    const updateQuestion = question;
    const questionNumber = updateQuestion.question_number;
    updateQuestion.options = options;
    const answer = { ...answers, [questionNumber]: parseInt(selectedAnswer) };
    setAnswers(answer);
    toast.success("Question Submitted Successfully");
  };

  const handleEdit = async () => {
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
        templateId: templateId,
        name: template.name,
        questions: addQuestions,
        answers: answers,
        isTabSwiching: tabSwitchings,
        screenshotTime: screenShotTime,
        attemptsOfQuiz: numberofAttempts,
      };
      const templateData = await editTemplate(body).unwrap();
      toast.success(templateData.message);
      setTemplateModal(false);
      navigate("/home");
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
  return (
    <div className="w-full">
      {template != null ? (
        <>
          <QuizTopBar
            setTemplateModal={setTemplateModal}
            quizName={template.name}
          />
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
                          : questions.questionType === "checkboxes"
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
            <div className=" bg-input w-[60%] py-[10%] px-[4%]">
              {addQuestions.length > 0 && question !== null ? (
                <div className=" bg-white px-[10%] py-[4%] border-[1px] border-slate-300 rounded-lg">
                  <div className="flex flex-row justify-between">
                    <p className="font-medium font-poppins text-[21px] text-tableText">
                      {question.questionType === "mcqs"
                        ? "Multiple Choice"
                        : question.questionType === "checkboxes"
                        ? "Checkbox"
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
                          placeholder={question.question}
                          value={question.question}
                          className="  my-[1%] rounded-lg p-2 w-[90%] focus:border-none active:border-none text-[23px] "
                          size="40"
                        />
                      </div>
                    </div>
                    <div className="my-2">
                      {question.options.map((item, i) => {
                        return (
                          <div className="flex flex-row">
                            {question.questionType === "checkboxes" ? (
                              <input
                                id={item.optionNumber}
                                value={item.value}
                                type="checkbox"
                                onChange={handleOptionChange}
                                class="w-4 h-4 my-5 mx-3 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 dark:focus:ring-blue-600 dark:ring-offset-gray-800 focus:ring-2 dark:bg-gray-700 dark:border-gray-600"
                              />
                            ) : (
                              <input
                                id={item.optionNumber}
                                type="radio"
                                value={item.value}
                                checked={selectedOption === item.value}
                                onChange={handleOptionChange}
                                class="w-4 h-4 my-5 mx-3 text-blue-600 bg-gray-100 border-gray-300 focus:ring-blue-500 dark:focus:ring-blue-600 dark:ring-offset-gray-800 focus:ring-2 dark:bg-gray-700 dark:border-gray-600"
                              />
                            )}
                            <input
                              onChange={(e) => handleChange(e, options)}
                              id={item.id}
                              value={item?.value}
                              className="border-t-[2px] border-l-[2px] border-b-[2px] my-[1%] rounded-l-lg p-2 w-[80%] border-lightGray"
                              size="40"
                            />
                            <div
                              className=" border-2 border-lightGray w-[7%] rounded-r-lg px-3 py-2  h-[20%] mt-[1%]"
                              onClick={() => handleRemoveClick(i)}
                            >
                              X
                            </div>
                          </div>
                        );
                      })}
                    </div>
                    <button
                      onClick={addInput}
                      className="bg-white text-violet underline font-bold w-[20%] py-2 rounded-md"
                    >
                      {question.questionType === "mcqs"
                        ? "Add Options"
                        : question.questionType === "checkboxes"
                        ? "Add Options"
                        : question.questionType === "yes/no"
                        ? "Add Options"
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
              <EditModal
                setTemplateModal={setTemplateModal}
                handleEdit={handleEdit}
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
        </>
      ) : (
        <div className="flex flex-col items-center justify-center w-screen h-screen">
          <Spinner />
        </div>
      )}
    </div>
  );
};

export default EditTemplate;
