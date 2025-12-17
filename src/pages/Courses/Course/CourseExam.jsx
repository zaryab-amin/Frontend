import React, { useEffect, useState } from "react";
import {
  Box,
  Center,
  Text,
  LoadingOverlay,
  Flex,
  Avatar,
  Image,
} from "@mantine/core";
import { useParams, useNavigate, useSearchParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";

import AcademyLogo from "../../../assets/Logo.png";
import { useAcademyStore } from "../../../store/useStore";
import { api } from "../../../config/api";
import { API_URL } from "../../../config";
import ExamIntroPage from "../../Client/Exam/components/IntroPage";
import ExamStartPage from "./CourseExamPage";

const ErrorDisplay = ({ user, errorData, onNavigateBack }) => {
  return (
    <Box className="w-full h-full md:h-screen flex flex-col">
      <Box className="bg-card p-8 md:p-4 text-white rounded-r-2xl flex flex-col justify-center w-full mb-8 md:mb-0 rounded-t-[22px] border-[0.886px] border-gray-400 bg-gradient-to-b from-[#AC71F0]/[0.25] to-white/[0.45] sticky top-0 z-10">
        <Box className="space-y-5 my-8">
          <Flex mb={20} pb={8} gap={20} align={"center"}>
            <Image src={AcademyLogo} />
          </Flex>
          <Box className="flex flex-col items-center justify-center">
            <Flex className="cursor-pointer" align={"center"} gap={5}>
              <Avatar src={user?.avatar} alt={user?.name} />
              <Text c={"#202020"} size={"16px"} fw={600}>
                {user?.name}
              </Text>
            </Flex>
            <Text className="text-primaryText text-md lg:text-2xl leading-9 font-semibold my-2">
              {errorData?.name || "Exam Access Error"}
            </Text>
          </Box>
        </Box>
      </Box>

      <Box className="w-full h-full flex flex-col justify-center items-center space-y-7 p-8 lg:p-0">
        <Box className="flex flex-col justify-center items-center space-y-8">
          <Text className="text-iconColor text-xs lg:text-2xl leading-5 font-medium text-center max-w-2xl">
            {errorData?.message || "Unable to load exam data."}
          </Text>
          <button
            onClick={onNavigateBack}
            className="flex justify-center items-center px-6 py-3 cursor-pointer rounded-xl !bg-[var(--primaryBlue)] text-white text-sm font-semibold hover:bg-purple-950 transition-all"
          >
            Go Back to Dashboard
          </button>
        </Box>
      </Box>
    </Box>
  );
};

const CourseExamPage = () => {
  const { id } = useParams();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [startExam, setStartExam] = useState(false);
  const [errorData, setErrorData] = useState(null);
  const { user } = useAcademyStore();

  const purchaseId = searchParams.get("purchaseId");
  const lectureId = searchParams.get("lectureId");

  const {
    data: examResponse,
    isFetching,
    isError,
  } = useQuery({
    queryKey: ["examData", id],
    queryFn: async () => {
      try {
        const response = await api.get(`${API_URL}/exam/${id}`);
        return response?.data?.data;
      } catch (error) {
        // Handle both 400 and 405 status codes for maximum attempts and other errors
        if (
          error.response &&
          (error.response.status === 405 || error.response.status === 400)
        ) {
          setErrorData(error.response.data);
        }
        throw error;
      }
    },
    refetchOnWindowFocus: false,
    refetchOnMount: false,
    refetchOnReconnect: false,
    staleTime: 60000,
  });

  if (isFetching) {
    return (
      <Center style={{ height: "100vh" }}>
        <LoadingOverlay
          visible={true}
          zIndex={1000}
          overlayProps={{ radius: "sm", blur: 2 }}
          loaderProps={{ color: "pink", type: "bars" }}
        />
      </Center>
    );
  }

  // Show error display for both maximum attempts error and other errors
  if (isError || errorData) {
    return (
      <ErrorDisplay
        user={user}
        errorData={errorData}
        onNavigateBack={() => navigate("/")}
      />
    );
  }

  const examData = {
    title: examResponse?.name || "Exam Title",
    description:
      examResponse?.description ||
      "Master your skills in ISO 27001 workshop facilitation and learn how to promote collaboration.",
  };

  const examDetails = {
    introText:
      "Test your skills with this quiz and receive a certificate and report immediately.",
    features: [
      {
        key: 1,
        iconType: "attempts",
        text: `${examResponse?.attemptsOfQuiz || 0} Attempts`,
      },
      {
        key: 2,
        iconType: "points",
        text: `${examResponse?.questions?.length || 0} Points`,
      },
      {
        key: 3,
        iconType: "questions",
        text: `${examResponse?.questions?.length || 0} Questions`,
      },
      {
        key: 4,
        iconType: "certificate",
        text: "Receive Certificate",
      },
    ],
  };

  return (
    <Box>
      {!startExam ? (
        <ExamIntroPage
          userData={user}
          examData={examData}
          examDetails={examDetails}
          setStartExam={setStartExam}
        />
      ) : (
        <ExamStartPage
          examData={examData}
          quiz={examResponse}
          purchaseId={purchaseId}
          quizId={id}
          lectureId={lectureId}
        />
      )}
    </Box>
  );
};

export default CourseExamPage;
