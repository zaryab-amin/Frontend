import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { Alert, Box, Center, Flex, Loader, Text } from "@mantine/core";
import {
  IconArrowLeft,
  IconChecks,
  IconReportSearch,
  IconCircleCheckFilled,
  IconAlertCircle,
} from "@tabler/icons-react";
import DOMPurify from "dompurify";
import { API_URL } from "../../../../../config";
import { api } from "../../../../../config/api";
import { Points } from "../../../../../utils/SvgIcons";
import { useAcademyStore } from "../../../../../store/useStore";

const OptionItem = ({ selectedOption, isMultipleAnswer, value, label, checked, isCorrect, onChange }) => (
  <Box
    onClick={() => onChange(
      isMultipleAnswer ?
        (selectedOption?.includes(value) ?
          selectedOption?.filter((option) => option !== value) :
          [...selectedOption, value]
        ) :
        value
    )}
    className={`flex justify-between items-center p-2 px-4 rounded-2xl border-2 cursor-pointer transition-all ${isCorrect
      ? "border-green-500 bg-green-50"
      : checked
        ? "border-primary bg-hover"
        : "border-gray-300 bg-optionBg hover:border-primary"
      }`}
  >
    <Text
      className={`text-md ${checked ? "font-semibold" : "font-normal"
        } text-primaryText`}
    >
      {label}
    </Text>
    {checked && <IconCircleCheckFilled size={20} className="text-primary" />}
    {isCorrect && (
      <IconCircleCheckFilled size={20} className="text-green-500" />
    )}
  </Box>
);

const QuestionOptions = ({ isMultipleAnswer, options, value, correctOption, onChange }) => (
  <Box className="space-y-4 w-full md:w-1/2">
    {options.map((option) => (
      <OptionItem
        key={option.optionId}
        value={option.optionId}
        label={option.value}
        selectedOption={value}
        isMultipleAnswer={isMultipleAnswer}
        checked={isMultipleAnswer ? value?.includes(option?.optionId) : value === option.optionId}
        isCorrect={correctOption?.includes(option.optionId)}
        onChange={onChange}
      />
    ))}
  </Box>
);

const Question = ({ questionData, selectedOption, onChange }) => (
  <Box className="mb-6 flex flex-col justify-center items-center w-full">
    <Text className="text-sm font-semibold mb-2">
      Question {questionData.question_number}
    </Text>
    <Text className="mb-4 text-lg">{questionData.question}</Text>
    <QuestionOptions
      options={questionData.options}
      value={selectedOption}
      isMultipeAnswer={questionData?.isMultipleAnswer}
      correctOption={questionData.correctOption}
      onChange={onChange}
    />
    <Box className="!bg-[var(--primaryBlue)] py-[0.01%] w-1/2 my-8" />
  </Box>
);

const ExamHeader = ({ quiz, onBack }) => {
  if (!quiz) return null;

  const { name, description, questions, attemptsOfQuiz } = quiz;

  return (
    <Box className="py-8 md:py-8 px-8 md:px-8 text-white flex flex-col justify-center w-full bg-gradient-to-b from-[#AC71F0]/[0.25] to-white/[0.45]">
      <Box className="flex justify-between my-3">
        <Flex className="space-x-2 lg:space-x-4">
          <IconArrowLeft
            className="text-primaryText cursor-pointer w-[10%] mt-[1px] lg:mt-2"
            onClick={onBack}
          />
          <Text className="text-[18px] lg:text-[26px] font-semibold text-primaryText w-full">
            Back to Dashboard
          </Text>
        </Flex>
      </Box>

      <Box className="flex flex-col justify-center items-center">
        <Text className="text-primaryText text-[18px] lg:text-[21px] font-semibold leading-9">
          {name}
        </Text>
        <Text
          className="text-[#383838CC] text-[15px] lg:text-[18px] font-normal leading-9"
          dangerouslySetInnerHTML={{
            __html: DOMPurify.sanitize(description),
          }}
        />
      </Box>

      <Box className="mt-4 xl:mt-2 flex flex-col lg:flex-row justify-center items-start lg:items-center lg:space-x-10 space-y-1 lg:space-y-0">
        <Box className="flex space-x-2">
          <IconChecks className="text-primary w-[16px]" stroke={2} />
          <Text className="text-[15px] font-medium text-[#383838]">
            {attemptsOfQuiz} Allowed Attempts
          </Text>
        </Box>
        <Box className="flex space-x-2">
          <Points />
          <Text className="text-[15px] font-medium text-[#383838]">
            {questions.length} points
          </Text>
        </Box>
        <Box className="flex space-x-2">
          <IconReportSearch className="text-primary w-[16px]" stroke={2} />
          <Text className="text-[15px] font-medium text-[#383838]">
            {questions.length} Questions
          </Text>
        </Box>
      </Box>
    </Box>
  );
};

const ViewQuiz = () => {
  const [selectedOptions, setSelectedOptions] = useState({});
  const navigate = useNavigate();
  const { id } = useParams();

  const { user } = useAcademyStore();

  console.log("USER------------------->", user);

  const {
    data: quiz,
    isFetching,
    isError,
    error,
  } = useQuery({
    queryKey: ["quiz", id],
    queryFn: async () => {
      const response = await api.get(`${API_URL}/quiz/${id}`);
      return response?.data?.data;
    },
    retry: 2,
    retryDelay: 1000,
    refetchOnWindowFocus: false,
    staleTime: 60000,
  });

  const handleOptionChange = (questionId, value) => {

    setSelectedOptions((prev) => ({
      ...prev,
      [questionId]: value,
    }));
  };

  const handleBack = () => {
    if (user?.role !== "user") {
      navigate(-1);
    } else {
      navigate(-1);
    }
  };
  if (isFetching) {
    return (
      <Center style={{ height: "100vh" }}>
        <Loader size="lg" />
        <Text ml="md">Loading quiz...</Text>
      </Center>
    );
  }

  if (isError) {
    return (
      <Alert
        icon={<IconAlertCircle size={16} />}
        title="Error"
        color="red"
        variant="filled"
        className="m-4"
      >
        {error?.response?.data?.message ||
          "Failed to load quiz. Please try again."}
      </Alert>
    );
  }

  return (
    <Box>
      <ExamHeader quiz={quiz} onBack={handleBack} />

      <Box className="px-[10%] py-[4%] flex flex-col justify-center items-center">
        {quiz?.questions.map((question) => (
          <Question
            key={question._id}
            questionData={question}
            selectedOption={selectedOptions[question._id]}
            // onChange={(value) => handleOptionChange(question._id, value)}
          />
        ))}

        {/* <Button
          className="flex items-center px-3 py-2 cursor-pointer rounded-xl !bg-[var(--primaryBlue)] text-white text-sm font-semibold hover:bg-purple-950 transition-all"
          loading={isFetching}
          loaderPosition="left"
        >
          {isFetching ? "Submitting..." : "Submit Quiz"}
        </Button> */}
      </Box>
    </Box>
  );
};

export default ViewQuiz;
