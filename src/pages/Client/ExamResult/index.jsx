import { Avatar, Badge, Box, Group, Text, LoadingOverlay } from "@mantine/core";
import { useEffect, useState } from "react";
import {
  IconArrowNarrowRight,
  IconCircleCheckFilled,
  IconCircleXFilled,
  IconArrowLeft,
} from "@tabler/icons-react";
import { useParams, useLocation } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { api } from "../../../config/api";
import { API_URL } from "../../../config";
import { useAcademyStore } from "../../../store/useStore";
import Certificate from "../Certificate/Certificate";
import { useNavigate } from "react-router-dom";

// OptionItem component for individual options with correct/incorrect handling
const OptionItem = ({ label, isCorrectAnswer, isWrongAnswer }) => {
  return (
    <Box
      className={`flex justify-between items-center py-2 px-4 rounded-2xl border-2 cursor-pointer transition-all ${
        isCorrectAnswer
          ? "border-green-500 bg-green-50"
          : isWrongAnswer
          ? "border-red-500 bg-red-50"
          : "border-gray-300 bg-gray-500 hover:border-primary"
      }`}
    >
      <Text
        className={`text-md ${
          isCorrectAnswer || isWrongAnswer ? "font-semibold text-black" : "font-normal text-white"
        } `}
      >
        {label}
      </Text>
      {isCorrectAnswer && (
        <IconCircleCheckFilled size={20} className="text-green-500" />
      )}
      {isWrongAnswer && (
        <IconCircleXFilled size={20} className="text-red-500" />
      )}
    </Box>
  );
};

// QuestionOptions component to handle option selections
const QuestionOptions = ({ options, value, correctIndex }) => {
  return (
    <Box className="space-y-4 w-full md:w-1/2">
      {options.map((option) => (
        <OptionItem
          key={option.optionId}
          value={option.value}
          label={option.value}
          checked={
            typeof value === "string"
              ? value === option.optionId
              : value?.includes(option.optionId)
          }
          correct={correctIndex?.includes(option?.optionId)}
          isCorrectAnswer={correctIndex?.includes(option?.optionId)}
          isWrongAnswer={
            !correctIndex?.includes(option?.optionId) &&
            (typeof value === "string"
              ? value === option.optionId
              : value?.includes(option.optionId))
          }
        />
      ))}
    </Box>
  );
};

// Reusable Question component to compare answers
const Question = ({ questionData, selectedOption, correctAnswerIndex }) => {
  return (
    <Box className="mb-6 flex flex-col justify-center items-start w-full">
      <Text className="text-sm font-semibold mb-2">
        {`Question ${questionData?.question_number}`}
      </Text>
      <Text className="mb-4 text-lg">{questionData.question}</Text>
      <QuestionOptions
        options={questionData.options}
        value={selectedOption?.value}
        correctIndex={correctAnswerIndex}
        selectedIndex={selectedOption?.value}
      />
      <div className="!bg-[var(--primaryBlue)] py-[0.01%] w-1/2 my-8" />
    </Box>
  );
};

// Main ExamResult component
const ExamResult = () => {
  const { id, purchaseId } = useParams();
  const location = useLocation();
  let result = null;
  const navigate = useNavigate();


  // Parse query parameters to check for courseId
  const queryParams = new URLSearchParams(location.search);
  const courseId = queryParams.get("courseId");

  const { user } = useAcademyStore();
  const [percentage, setPercentage] = useState();

  const { data: reportResponse, isFetching } = useQuery(
    ["reportData", id],
    async () => {
      try {
        const response = await api.get(`${API_URL}/report/${id}`);
        return response?.data;
      } catch (error) {
        console.error("Failed to fetch report data:", error);
        return {};
      }
    },
    { refetchOnWindowFocus: false }
  );

  if (reportResponse) {
    console.log("response------------>", reportResponse.data);
    result = reportResponse.data;
  }

  function timeDifference(timestamp1, timestamp2) {
    const date1 = new Date(timestamp1);
    const date2 = new Date(timestamp2);
    let difference = date2.getTime() - date1.getTime();

    const minutesDifference = Math.floor(difference / 1000 / 60);
    difference -= minutesDifference * 1000 * 60;

    const secondsDifference = Math.floor(difference / 1000);

    return minutesDifference + " : " + secondsDifference + " sec ";
  }

  const formatDate = (timestamp) => {
    const date = new Date(timestamp);
    const result = date.toDateString();
    return result;
  };

  const handleAttempt = (quiz) => {
    window.location.reload(true); // Clear cache
    window.location.href = `/quizzes/exam/${quiz?._id}?purchaseId=${purchaseId}`;
  };

  const handleBackClick = () => {
    if (courseId) {
      navigate(-1);
      // window.location.href = `/course/${courseId}/module`;
    } else {
      window.location.href = "/quizzes";
    }
  };

  useEffect(() => {
    const value = (result?.score / result?.totalScore) * 100;
    setPercentage(value);
  }, [result]);

  return (
    <Box className="py-[3%] px-[8%]">
      {/* Back Button */}
      <button
        onClick={handleBackClick}
        className="flex items-center mb-4 px-3 py-2 rounded-xl bg-gray-100 text-gray-700 hover:bg-gray-200 transition-all"
      >
        <IconArrowLeft size={18} className="mr-2" />
        Back
      </button>

      {isFetching ? (
        <Box className="flex justify-center items-center h-screen">
          <LoadingOverlay
            visible={true}
            zIndex={1000}
            overlayProps={{ radius: "sm", blur: 2 }}
            loaderProps={{ color: "pink", type: "bars" }}
          />
        </Box>
      ) : (
        <>
          {percentage >= 70 && purchaseId !== undefined && (
            <Certificate certificateInfo={result?.certificate} />
          )}

          {/* Header Section */}
          <Box className="bg-[var(--bgGrey)] border p-8 md:p-8 text-white rounded-2xl flex flex-col justify-center w-full mb-8 md:mb-0 border-[#4b4b4b]">
            <Box className="flex flex-col md:flex-row justify-between">
              <Box className="flex flex-col items-start justify-center">
                <Text className="text-[22px] text-white font-semibold">
                  {result?.quiz?.name}
                </Text>
                <Text className="text-gray-300 text-[18px] ">
                  Master your skills in ISO 27001 workshop facilitation and
                  learn how to promote collaboration.
                </Text>
              </Box>
              {purchaseId !== undefined && (
                <button
                  className="flex items-center px-3 cursor-pointer h-[40px] rounded-xl !bg-[var(--primaryBlue)] text-white text-sm font-semibold hover:bg-purple-950 transition-all my-3 md:my-0"
                  onClick={() => handleAttempt(result?.quiz)}
                >
                  Another Attempt
                  <IconArrowNarrowRight size={18} className="ml-2" />
                </button>
              )}
            </Box>

            {/* User Info Section */}
            <Box className="flex flex-col md:flex-row items-center p-4 space-y-5 md:space-x-28 mt-[2%]">
              <Box className="flex flex-col md:flex-row items-center justify-center space-x-4">
                <Avatar src={user?.avatar} size="lg" radius="xl" />
                <Box className="flex flex-col justify-center items-center md:items-start my-2 md:my-0 space-y-2 md:space-y-1">
                  <Badge
                    variant="filled"
                    className="!bg-[var(--primaryBlue)] text-primary"
                    size="sm"
                  >
                    Attempt 1
                  </Badge>
                  <Text className="text-lg text-gray-300 font-semibold">
                    {user?.name}
                  </Text>
                  <Group>
                    {percentage >= 70 ? (
                      <Badge color="green" radius="md">
                        Pass
                      </Badge>
                    ) : (
                      <Badge color="red" radius="md">
                        Fail
                      </Badge>
                    )}

                    <Text className="text-[13px] text-gray-500">
                      {formatDate(result.createdAt)}
                    </Text>
                  </Group>
                </Box>
              </Box>

              {/* Stats Section */}
              <Box className="flex flex-col md:flex-row space-y-5 md:space-y-0 lg:space-x-20">
                <Box className="flex flex-col items-center">
                  <Text className="text-gray-300 text-[26px] font-semibold">
                    {timeDifference(result?.quizStarted, result?.quizEnded)}
                  </Text>
                  <Text className="!text-gray-500 text-[13px] font-medium">
                    Time Taken
                  </Text>
                </Box>
                <Box className="flex flex-col items-center">
                  <Text className="text-gray-300 text-[26px] font-semibold">
                    {result.score} / {result.totalScore}
                  </Text>
                  <Text className="!text-gray-500 text-[13px] font-medium">
                    Score
                  </Text>
                </Box>
                <Box className="flex flex-col items-center">
                  <Text className="text-gray-300 text-[26px] font-semibold">
                    {percentage} %
                  </Text>
                  <Text className="!text-gray-500 text-[13px] font-medium">
                    Percentage Score
                  </Text>
                </Box>
                <Box className="flex flex-col items-center">
                  <Text className="text-gray-300 text-[26px] font-semibold">
                    {Object.keys(result?.attempted_questions || {}).length} /{" "}
                    {result?.totalScore}
                  </Text>
                  <Text className="!text-gray-500 text-[13px] font-medium">
                    Attempted Questions
                  </Text>
                </Box>
              </Box>
            </Box>
          </Box>

          {/* Main Content Section */}
          <Box className="py-[4%] flex flex-col justify-center items-start overflow-y-auto">
            {/* Render Feedback or Questions based on the presence of feedback */}
            {result?.feedback ? (
              // Display feedback if present
              <Box className="w-full p-4 bg-red-100 border border-red-300 rounded-md mb-4">
                <Text className="text-lg font-semibold text-red-600">
                  Feedback
                </Text>
                <Text className="text-md text-red-500">{result.feedback}</Text>
              </Box>
            ) : (
              // Render questions if no feedback is present
              <>
                <Text className="text-lg font-semibold mb-2">Your Answers</Text>
                {result?.quiz?.questions?.map((question) => (
                  <Question
                    key={question?.question_number}
                    questionData={question}
                    selectedOption={result?.attempted_questions[question._id]}
                    correctAnswerIndex={question?.correctOption}
                  />
                ))}
              </>
            )}
          </Box>
        </>
      )}
    </Box>
  );
};

export default ExamResult;
