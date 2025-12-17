import { useEffect, useState } from "react";
import { Box, Center, LoadingOverlay } from "@mantine/core";
import Header from "./components/Header";
import CreateQuizContent from "./components/CreateQuizContent";
import QuizSettings from "./components/QuizSettings";
import { useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { api } from "../../../../../config/api";
import { API_URL } from "../../../../../config";
import { showErrorNotification } from "../../../../../components/CustomToast";

const QuizCreation = () => {
  const { id } = useParams();
  const [activeTab, setActiveTab] = useState("createQuiz");
  const [questions, setQuestions] = useState([]);
  const [currentQuestion, setCurrentQuestion] = useState(null);

  const {
    data: quizResponse,
    isFetching,
    refetch,
  } = useQuery(
    ["quizData", id],
    async () => {
      try {
        const response = await api.get(`${API_URL}/quiz/getQuizForAdmin/${id}`);
        return response?.data?.data;
      } catch (error) {
        if (error.response && error.response.status === 405) {
          showErrorNotification(error.response.data);
        }
        throw error;
      }
    },
    {
      refetchOnWindowFocus: false,
      refetchOnMount: false,
      refetchOnReconnect: false,
      staleTime: 60000,
    }
  );

  useEffect(() => {
    if (quizResponse?.questions) {
      const formattedQuestions = quizResponse.questions.map((q, index) => ({
        id: index + 1,
        _id: q._id,
        title: q.question,
        type: q.questionType,
        options: q.options,
        correctOption: q.correctOption,
        descriptiveAnswers: q.descriptiveAnswers || [],
        quiz: q.quiz,
        question_number: index + 1,
      }));
      setQuestions(formattedQuestions);
    }
  }, [quizResponse]);

  if (isFetching) {
    return (
      <Center style={{ height: "100vh" }}>
        <LoadingOverlay
          visible={true}
          zIndex={1000}
          overlayProps={{ radius: "sm", blur: 2 }}
          // loaderProps={{ color: "pink", type: "bars" }}
        />
      </Center>
    );
  }

  const handleChangeTab = (tab) => {
    setActiveTab(tab);
    setCurrentQuestion(null);
  };

  const handleAddNewQuestion = () => {
    // Check if there's an unsaved question
    const hasUnsavedQuestion = questions.some((q) => !q._id);

    if (hasUnsavedQuestion) {
      showErrorNotification(
        "Please save the current question before adding a new one"
      );
      return;
    }

    const newQuestion = {
      id: questions.length + 1,
      question_number: questions.length + 1,
      title: "",
      type: "yes/no",
      options: [
        {
          optionId: `option-${Math.random().toString(36).substr(2, 6)}`,
          value: "Yes",
        },
        {
          optionId: `option-${Math.random().toString(36).substr(2, 6)}`,
          value: "No",
        },
      ],
      correctOption: [],
      descriptiveAnswers: [],
      quiz: id,
    };

    setQuestions([...questions, newQuestion]);
    setCurrentQuestion(newQuestion);
  };

  const handleQuestionSelect = (question) => {
    // If the clicked question is the same as current, do nothing
    if (currentQuestion?.id === question?.id) {
      return;
    }

    // If question is null, clear selection
    if (!question) {
      setCurrentQuestion(null);
      return;
    }

    // Find the exact question from the questions array
    const selectedQuestion = questions.find((q) => q.id === question.id);
    if (selectedQuestion) {
      setCurrentQuestion(selectedQuestion);
    }
  };

  const handleUpdateQuestion = (questionId, updatedFields) => {
    const updatedQuestions = questions.map((question) =>
      question._id === questionId
        ? {
          ...question,
          ...updatedFields,
        }
        : question
    );

    setQuestions(updatedQuestions);

    if (currentQuestion && currentQuestion._id === questionId) {
      setCurrentQuestion((prev) => ({
        ...prev,
        ...updatedFields,
      }));
    }
  };

  const handleDeleteQuestion = async (questionId) => {
    try {
      const updatedQuestions = questions
        .filter((question) => question.id !== questionId)
        .map((question, index) => ({
          ...question,
          id: index + 1,
          question_number: index + 1,
        }));

      setQuestions(updatedQuestions);
      setCurrentQuestion(null);
    } catch (error) {
      console.error("Error deleting question:", error);
      showErrorNotification("Failed to delete question");
    }
  };

  return (
    <Box className="w-full h-full md:h-screen flex flex-col">
      <Header
        activeTab={activeTab}
        handleChangeTab={handleChangeTab}
        quizId={id}
        quiz={quizResponse}
        title={quizResponse?.name}
        description={quizResponse?.description}
        refetch={refetch}
      />

      {activeTab === "createQuiz" ? (
        <CreateQuizContent
          quizId={id}
          questions={questions}
          onAddQuestion={handleAddNewQuestion}
          onSelectQuestion={handleQuestionSelect}
          currentQuestion={currentQuestion}
          onUpdateQuestion={handleUpdateQuestion}
          onDelete={handleDeleteQuestion}
          refetch={refetch}
        />
      ) : (
        <QuizSettings quizId={id} quiz={quizResponse} />
      )}
    </Box>
  );
};

export default QuizCreation;
