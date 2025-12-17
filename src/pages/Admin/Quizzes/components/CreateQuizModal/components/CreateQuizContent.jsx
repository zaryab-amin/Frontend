import { Box } from "@mantine/core";
import QuestionList from "./QuestionList";
import QuestionDetail from "./QuestionDetail";
import EmptyState from "./EmptyState";
import { useEffect, useRef } from "react";

const CreateQuizContent = ({
  quizId,
  questions,
  onAddQuestion,
  onSelectQuestion,
  currentQuestion,
  onUpdateQuestion,
  onDelete,
  refetch,
}) => {
  const questionRefs = useRef({});

  useEffect(() => {
    if (currentQuestion && questionRefs.current[currentQuestion.id]) {
      questionRefs.current[currentQuestion.id].scrollIntoView({
        behavior: "smooth",
        block: "center",
      });
    }
  }, [currentQuestion]);
  return (
    <Box className="py-6 px-8 flex flex-col lg:flex-row justify-between w-full h-full bg-[#121416] text-[#E4E4E4]">
      <QuestionList
        questions={questions}
        onAddQuestion={onAddQuestion}
        onSelectQuestion={onSelectQuestion}
        currentQuestion={currentQuestion}
      />

      <Box className="w-full lg:w-[74%] overflow-y-auto">
        {questions.length > 0 ? (
          <Box className="space-y-6">
            {questions.map((question, index) => (
              <Box
                key={question.id}
                ref={(el) => (questionRefs.current[question.id] = el)}
              >
                <QuestionDetail
                  quizId={quizId}
                  question={question}
                  questionNumber={index}
                  onUpdateQuestion={onUpdateQuestion}
                  onDelete={onDelete}
                  refetch={refetch}
                  onAddQuestion={onAddQuestion}
                  totalQuestions={questions?.length}
                />
              </Box>
            ))}
          </Box>
        ) : (
          <EmptyState onAddQuestion={onAddQuestion} />
        )}
      </Box>
    </Box>
  );
};

export default CreateQuizContent;
