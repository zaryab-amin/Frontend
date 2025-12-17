import { useState, useEffect } from "react";
import { Box, Flex, Image, Loader, Text } from "@mantine/core";
import { useNavigate } from "react-router-dom";
import { useMutation } from "@tanstack/react-query";
import { showNotification } from "@mantine/notifications";
import { IconAlertCircle, IconCircleCheckFilled } from "@tabler/icons-react";
import AcademyLogo from "../../../../../assets/Logo.png";
import { API_URL } from "../../../../../config";
import { api } from "../../../../../config/api";
import DOMPurify from "dompurify";

const OptionItem = ({ selectedOption, isMultipleAnswer, value, label, checked, onChange }) => {
  return (
    <Box
      onClick={() => onChange(
        isMultipleAnswer ?
          (selectedOption?.includes(value) ?
            selectedOption?.filter((option) => option !== value) :
            [...(selectedOption || []), value]
          ) :
          value
      )}
      className={`flex justify-between items-center p-3 px-5 rounded-2xl border cursor-pointer transition-all duration-200 
        ${
          checked
            ? "border-[#7E7E86] bg-[var(--primaryBlue)]"
            : "border-[#3d3d3d] bg-[var(--bgGrey)] hover:border-[#7E7E86] hover:bg-[var(--primaryBlue)]"
        }`}
    >
      <Text
        className={`text-[15px] ${
          checked ? "text-white font-semibold" : "text-gray-200 font-normal"
        }`}
      >
        {label}
      </Text>
      {checked && <IconCircleCheckFilled size={20} className="text-white transition-transform duration-200 scale-110" /> }
    </Box>
  );
};

const QuestionOptions = ({ isMultipleAnswer, options, value, onChange }) => {
  return (
    <Box className="space-y-3 w-full md:w-2/3">
      {options.map((option) => (
        <OptionItem
          key={option.optionId}
          value={option.optionId}
          selectedOption={value}
          isMultipleAnswer={isMultipleAnswer}
          label={option.value}
          checked={
    isMultipleAnswer
      ? value?.includes(option?.optionId)
      : value === option.optionId
  }
          onChange={onChange}
        />
      ))}
    </Box>
  );
};

const Question = ({ questionData, selectedOption, onChange }) => {
  return (
    <Box
      className="mb-8 w-full max-w-3xl bg-[#2a2a2a] p-6 rounded-xl shadow-sm border border-[#3d3d3d]
                 transition-all duration-200 hover:shadow-md"
    >
      {/* Question Number */}
      <Text className="text-sm font-semibold text-[var(--primaryBlue)] mb-2 uppercase tracking-wide">
        {`Question ${questionData.question_number}`}
      </Text>

      {/* Question Text */}
      <Text className="mb-5 text-lg text-gray-100 leading-relaxed">
        {questionData.question}
      </Text>

      {/* Options */}
      <QuestionOptions
        options={questionData.options}
        value={selectedOption}
        isMultipleAnswer={questionData?.isMultipleAnswer}
        onChange={onChange}
      />

      {/* Divider */}
      <div className="bg-[#4b4b4b] h-[1px] w-full mt-6" />
    </Box>
  );
};

const ExamHeader = ({ examTitle, description }) => {
  return (
    <Box
      className="p-8 md:p-4 rounded-r-2xl flex flex-col justify-center w-full mb-8 md:mb-0 
      border border-[#3a3a3a] bg-[var(--bgGrey)] bg-no-repeat bg-cover"
    >
      <Box className="space-y-5 my-8">
        {/* <Flex gap={10} align="center">
          <Image src={AcademyLogo} w={37} h={37} />
          <Text size="25px" fw={700} c="#ffffff">
            Academy
          </Text>
        </Flex> */}
        <Flex mb={20} pb={8} gap={20} align={"center"} justify={"center"}>
                    <Image src={AcademyLogo} />
          </Flex>
      </Box>

      <Box className="flex flex-col items-center justify-center">
        <Text className="text-[21px] text-white font-semibold">
          {examTitle}
        </Text>
        <Text
          className="text-gray-300 text-[16px] leading-6 font-medium text-center"
          dangerouslySetInnerHTML={{
            __html: DOMPurify.sanitize(description),
          }}
        />
      </Box>
    </Box>
  );
};

const ExamStartPage = ({ examData, quiz, purchaseId }) => {
  const [selectedOptions, setSelectedOptions] = useState({});
  const [startTime, setStartTime] = useState(null);
  const [tabSwitch, setTabSwitch] = useState(0);
  const navigate = useNavigate();

  // Set quiz start time
  useEffect(() => {
    setStartTime(Date.now());
  }, []);

  // Handle tab switching
  useEffect(() => {
    const handleVisibilityChange = () => {
      if (document.hidden) {
        showNotification({
          title: "Switched Tab",
          message: "You switched tabs or minimized the window.",
          color: "red",
        });
        setTabSwitch((prev) => prev + 1);
      }
    };
    document.addEventListener("visibilitychange", handleVisibilityChange);
    return () =>
      document.removeEventListener("visibilitychange", handleVisibilityChange);
  }, []);

  // Mutation for submission
  const submitExam = async (body) => {
    const response = await api.post(`${API_URL}/exam/`, body);
    return response.data;
  };

  const { mutate: submitExamMutation, isLoading } = useMutation(submitExam, {
    onSuccess: (data) => {
      showNotification({
        title: "Exam Submitted",
        message: "Your exam was successfully submitted!",
        color: "green",
      });
      navigate(`/exam-result/${data?.result?.report}/${purchaseId}`);
    },
    onError: (error) => {
      console.error("Error during submission:", error);
      showNotification({
        title: "Submission Failed",
        message: "There was an error submitting your exam. Please try again.",
        color: "red",
      });
    },
  });

  // Handle option selection
  const handleOptionChange = (questionId, value) => {
    setSelectedOptions((prev) => ({
      ...prev,
      [questionId]: value,
    }));
  };

  // Handle submit
  const handleSubmit = () => {
    const allQuestionsAnswered = quiz.questions.every(
      (question) => selectedOptions[question._id] !== undefined
    );

    if (!allQuestionsAnswered) {
      showNotification({
        title: "Incomplete Exam",
        message: "Please answer all questions before submitting the exam.",
        color: "yellow",
        icon: <IconAlertCircle size={16} />,
        autoClose: 3000,
      });
      return;
    }

    const formattedAnswers = quiz.questions.reduce((result, question) => {
      const selectedOption = selectedOptions[question._id];
      if (question?.isMultipleAnswer) {
        const findOption = question.options.filter((option) =>
          selectedOption?.includes(option.optionId)
        );
        result[question._id] = {
          value: findOption.map((option) => option.optionId),
        };
      } else {
        const findOption = question.options.find(
          (option) => option.optionId === selectedOption
        );
        result[question._id] = { value: findOption.optionId };
      }
      return result;
    }, {});

    const body = {
      purchaseId,
      quizId: quiz?._id,
      userAnswers: formattedAnswers,
      quizStarted: startTime,
      quizEnded: Date.now(),
    };

    submitExamMutation(body);
  };

  // End quiz if tab switched twice
  useEffect(() => {
    if (tabSwitch >= 2) {
      const endQuiz = async () => {
        const body = {
          feedback: "tab switched multiple times",
          quizId: quiz?.quizId,
        };
        const examData = await submitExamMutation(body).unwrap();
        showNotification({
          title: "Exam Submitted",
          message: examData.message,
          color: "green",
        });
        const resultId = examData.result.report;
        navigate(`/result/${resultId}`);
      };
      endQuiz();
      setTabSwitch(0);
    }
  }, [tabSwitch]);

  return (
    <Box className="bg-[var(--bgGrey)] min-h-screen text-gray-100">
      {/* Header */}
      <ExamHeader
        examTitle={examData?.title}
        description={examData?.description}
      />

      {/* Questions */}
      <Box className="px-[10%] py-[4%] flex flex-col justify-center items-center overflow-y-auto">
        {quiz.questions.map((question) => (
          <Question
            key={question._id}
            questionData={question}
            selectedOption={selectedOptions[question._id]}
            onChange={(value) => handleOptionChange(question._id, value)}
          />
        ))}

        {/* Submit Button */}
        <button
          className={`flex items-center justify-center gap-2 px-6 py-3 mt-8 rounded-lg text-sm font-semibold shadow-md transition-all duration-200 
          ${
            isLoading
              ? "bg-[#3a3a3a] text-gray-400 cursor-not-allowed"
              : "bg-[#427A8A] text-white"
          }`}
          onClick={handleSubmit}
          disabled={isLoading}
        >
          {isLoading ? (
            <Loader size="xs" color="white" />
          ) : (
            <IconCircleCheckFilled size={18} />
          )}
          {isLoading ? "Submitting..." : "Submit Answers"}
        </button>
      </Box>
    </Box>
  );
};

export default ExamStartPage;
