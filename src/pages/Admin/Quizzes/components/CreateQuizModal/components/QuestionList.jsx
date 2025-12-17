import { Box, Button, Text } from "@mantine/core";
import { IconPlus, IconArrowRight } from "@tabler/icons-react";
import { useEffect } from "react";

const truncateText = (text, maxLength) => {
  return text?.length > maxLength ? `${text.substring(0, maxLength)}...` : text;
};

const QuestionList = ({
  questions = [],
  onAddQuestion,
  onSelectQuestion,
  currentQuestion,
}) => {
  useEffect(() => {
    if (
      currentQuestion &&
      !questions.some((q) => q._id === currentQuestion._id)
    ) {
      onSelectQuestion(null);
    }
  }, [questions, currentQuestion, onSelectQuestion]);

  const handleQuestionClick = (question) => {
    if (currentQuestion?._id === question._id) {
      return;
    }
    onSelectQuestion(question);
  };

  // Sort questions, handling both new and existing questions
  const sortedQuestions = [...questions].sort((a, b) => {
    // If both questions have _id, use localeCompare
    if (a._id && b._id) {
      return a._id.localeCompare(b._id);
    }
    // If only one has _id, put the one without _id at the end
    if (a._id) return -1;
    if (b._id) return 1;
    // If neither has _id, sort by question number or index
    return a.question_number - b.question_number;
  });

  return (
    <Box className="lg:w-[24%]">
      <Text className="font-semibold text-md lg:text-2xl mb-5">
        Content
      </Text>
      <Button
        variant="outline"
        leftSection={<IconPlus />}
        onClick={onAddQuestion}
        aria-label="Add New Question"
      >
        Add New Question
      </Button>
      <Box className="mt-4 space-y-4 overflow-y-auto h-[60vh] px-2">
        {sortedQuestions.map((question, index) => (
          <Box
            key={question._id || `new-question-${index}`}
            className={`w-full justify-start rounded-2xl border transition-all duration-200 ${
              currentQuestion?._id === question._id
                ? "border-[#427A8A66] bg-[#427A8A12]"
                : "border-transparent bg-transparent hover:bg-[#427A8A08]"
            } py-[19px] px-[30px] cursor-pointer`}
            onClick={() => handleQuestionClick(question)}
            aria-label={`Select Question ${index + 1}`}
          >
            <Box className="border-l-2 border-l-primary px-2">
              <Text className="text-primary font-semibold text-[14px]">
                Question {index + 1}
              </Text>
            </Box>
            <Box className="flex px-2 space-x-4">
              <Text className="text-lg font-normal">
                {truncateText(question.title || "Untitled Question", 20)}
              </Text>
              <IconArrowRight
                className={`text-primary my-[2px] transition-transform duration-200 ${
                  currentQuestion?._id === question._id
                    ? "transform translate-x-1"
                    : ""
                }`}
              />
            </Box>
          </Box>
        ))}
        {questions.length === 0 && (
          <Text className="text-gray-500 mt-4">No questions available.</Text>
        )}
      </Box>
    </Box>
  );
};

export default QuestionList;
