import { useState, useEffect } from "react";
import { Box, Loader, Text } from "@mantine/core";
import { useNavigate } from "react-router-dom";
import { useMutation } from "@tanstack/react-query";
import { showNotification } from "@mantine/notifications";
import { IconAlertCircle, IconCircleCheckFilled } from "@tabler/icons-react";
// import AcademyLogo from "../../../assets/AcademyLogo.png";
import { api } from "../../../config/api";
import { API_URL } from "../../../config";

const OptionItem = ({
  selectedOption,
  isMultipleAnswer,
  value,
  label,
  checked,
  onChange,
}) => {
  return (
    <Box
      onClick={() =>
        onChange(
          isMultipleAnswer
            ? selectedOption?.includes(value)
              ? selectedOption?.filter((option) => option !== value)
              : [...(selectedOption || []), value]
            : value
        )
      }
      className={`flex justify-between items-center p-2 px-4 rounded-2xl border-2 cursor-pointer transition-all ${
        checked
          ? "border-[var(--primaryBlue)] bg-hover"
          : "border-gray-300 bg-gray-500 hover:border-primary"
      }`}
    >
      <Text
        className={`text-md ${
          checked ? "font-semibold !text-white" : "font-normal !text-black"
        } `}
      >
        {label}
      </Text>
      {checked && <IconCircleCheckFilled size={20} className="!text-[var(--primaryBlue)]" />}
    </Box>
  );
};

const QuestionOptions = ({ isMultipleAnswer, options, value, onChange }) => {
  return (
    <Box className="space-y-4 w-full md:w-1/2">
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
    <Box className="mb-6 flex flex-col justify-center items-center w-full">
      <Text className="text-sm font-semibold mb-2">
        {`Question ${questionData.question_number}`}
      </Text>
      <Text className="mb-4 text-lg">{questionData.question}</Text>
      <QuestionOptions
        options={questionData.options}
        value={selectedOption}
        isMultipleAnswer={questionData?.isMultipleAnswer}
        onChange={onChange}
      />
      <div className="!bg-[var(--primaryBlue)] py-[0.01%] w-1/2 my-8" />
    </Box>
  );
};

// const ExamHeader = ({ examTitle, description }) => {
//   return (
//     <Box className="bg-card p-8 md:p-4 text-white rounded-r-2xl flex flex-col justify-center w-full mb-8 md:mb-0 border-[0.886px] border-gray-400 bg-gradient-to-b from-[#AC71F0]/[0.25] to-white/[0.45]">
//       <Box className="space-y-5 my-8">
//         <Flex mb={20} pb={8} gap={20} align={"center"}>
//           <Image src={AcademyLogo} w={37} h={37} />
//           <Text size={"25px"} fw={700} c={"var(--textBlack)"}>
//             Academy
//           </Text>
//         </Flex>
//       </Box>

//       <Box className="flex flex-col items-center justify-center">
//         <Text className="text-lg md:text-2xl text-primaryText font-semibold">
//           {examTitle}
//         </Text>
//         <Text className="text-iconColor text-sm md:text-lg">{description}</Text>
//       </Box>
//     </Box>
//   );
// };

const ExamStartPage = ({ quiz, purchaseId, courseId, quizId, lectureId }) => {
  const [selectedOptions, setSelectedOptions] = useState({});
  const [startTime, setStartTime] = useState(null);
  const navigate = useNavigate();
  const [tabSwitch, setTabSwitch] = useState(0);

  console.log("courseId", courseId);
  useEffect(() => {
    setStartTime(Date.now());
  }, []);

  useEffect(() => {
    const handleVisibilityChange = () => {
      if (document.hidden) {
        showNotification({
          title: "Switched Tab",
          message: "You switched tabs or minimized the window.",
          color: "red",
        });
        setTabSwitch((prev) => prev + 1);
      } else {
        console.log(
          "User has switched back to the tab or maximized the window"
        );
      }
    };

    document.addEventListener("visibilitychange", handleVisibilityChange);

    return () => {
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, []);

  const submitExam = async (body) => {
    const response = await api.post(
      `${API_URL}/exam/submitCourseQuiz/${purchaseId}/${quizId}`,
      body
    );
    return response.data;
  };

  const { mutate: submitExamMutation, isLoading } = useMutation(submitExam, {
    onSuccess: (data) => {
      console.log("Exam Submission Response:", data);

      showNotification({
        title: "Exam Submitted",
        message: "Your exam was successfully submitted!",
        color: "green",
      });
      const resultUrl = courseId
        ? `/exam-result/${data?.result?.report}?courseId=${courseId}`
        : `/exam-result/${data?.result?.report}`;

      navigate(resultUrl);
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

  const handleOptionChange = (questionId, value) => {
    setSelectedOptions((prev) => ({
      ...prev,
      [questionId]: value,
    }));
  };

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
      lectureId: lectureId,
      quizId: quiz?._id,
      userAnswers: formattedAnswers,
      quizStarted: startTime,
      quizEnded: Date.now(),
    };

    console.log(body);

    submitExamMutation(body);
  };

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

  if (tabSwitch >= 2) {
    endQuiz();
    setTabSwitch(0);
  }

  return (
    <Box>
      <Box className="px-[10%] py-[4%] flex flex-col justify-center items-center overflow-y-auto">
        {quiz.questions.map((question) => (
          <Question
            key={question._id}
            questionData={question}
            selectedOption={selectedOptions[question._id]}
            onChange={(value) => handleOptionChange(question._id, value)}
          />
        ))}

        <button
          className="flex items-center px-3 py-2 cursor-pointer rounded-xl !bg-[var(--primaryBlue)] text-white text-sm font-semibold transition-all"
          onClick={handleSubmit}
          disabled={isLoading}
        >
          {isLoading ? (
            <Loader size="xs" color="white" className="mr-2" />
          ) : (
            <IconCircleCheckFilled size={18} className="mr-2" />
          )}
          {isLoading ? "Submitting..." : "Submit Answers"}
        </button>
      </Box>
    </Box>
  );
};

export default ExamStartPage;
