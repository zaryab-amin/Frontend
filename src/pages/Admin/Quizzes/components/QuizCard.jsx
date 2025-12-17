import { Card, Badge, Text, Image, Box, ActionIcon } from "@mantine/core";
import {
  IconChecks,
  IconEdit,
  IconEye,
  IconRefresh,
  IconReportSearch,
  IconTrash,
} from "@tabler/icons-react";
import { Calendar, Points, QuizAnalytics } from "../../../../utils/SvgIcons";
import { useDisclosure } from "@mantine/hooks";
import CreateQuiz from "./CreateQuizModal";
import DOMPurify from "dompurify";
import { useMutation } from "@tanstack/react-query";
import { api } from "../../../../config/api";
import { API_URL } from "../../../../config";
import {
  showErrorNotification,
  showSuccessNotification,
} from "../../../../components/CustomToast";
import { useState } from "react";
import DeleteConfirmationModal from "./DeleteModal";
import { useNavigate } from "react-router-dom";
import { getRandomPlaceholderImage } from "../../../../utils/randomPlaceholderImage";

const QuizCards = ({
  quiz,
  title,
  description,
  attempts,
  points,
  questions,
  image,
  responses,
  createdAt,
  refetch,
}) => {
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);

  const { mutateAsync: deleteQuiz, isLoading: isDeleteLoading } = useMutation({
    mutationKey: ["publishQuiz"],
    mutationFn: async (values) => {
      const res = await api.delete(
        `${API_URL}/quiz/delete/${quiz?.id}`,
        values
      );
      return res.data;
    },
    onSuccess: () => {
      showSuccessNotification("Quiz Deleted successfully");
    },
    onError: () => {
      showErrorNotification("Failed to delete quiz");
    },
  });

  const handleDelete = async () => {
    await deleteQuiz();
    closeDeleteModal();
    refetch();
  };

  const openDeleteModal = () => setIsDeleteModalOpen(true);
  const closeDeleteModal = () => setIsDeleteModalOpen(false);

  const navigate = useNavigate();

  const handleQuizAnalytics = () => {
    navigate(`/admin-quiz-analytics/${quiz.id}`);
  };

  const handleQuizViews = () => {
    navigate(`/quiz-views/${quiz.id}`);
  };

  const handleEdit = () => {
    navigate(`/quizzes-creation/${quiz.id}`);
  };
  return (
    <Card padding="lg" radius="md" bg={"var(--bgWhite)"} className="h-full">
      <Box className="flex flex-col lg:flex-row cursor-pointer">
        <Box className="flex flex-col lg:flex-row w-full md:space-x-4 ">
          <Image
            src={image}
            fallbackSrc={getRandomPlaceholderImage().image}
            alt="Course Image"
            h={100}
            radius="md"
          />
          <Box
            align="flex-start"
            className="flex flex-col justify-between pb-4 "
          >
            <Box className="space-y-1">
              <Text className="text-primaryText text-md lg:text-lg font-semibold leading-5">
                {title}
              </Text>
              <Text
                className="text-textColor text-[14px] lg:text-[14px] font-medium leading-4"
                dangerouslySetInnerHTML={{
                  __html: DOMPurify.sanitize(description),
                }}
              />
            </Box>

            <Box className="mt-4 xl:mt-2 flex items-center flex-col lg:flex-row lg:space-x-4 space-y-1 lg:space-y-0">
              <Badge
                leftSection={<IconRefresh className="w-5" />}
                className="pb-[9.5%] lg:pb-[3.5%] py-[2%] lg:py-[1%] px-[10px] capitalize rounded-lg bg-[#34BFA2]"
              >
                <Text className="text-sm font-medium">
                  {responses} Responses
                </Text>
              </Badge>
              <Box className="flex space-x-1">
                <IconChecks className="text-primary w-[16px] " stroke={2} />
                <Text className="text-[13px] mt-[2px] font-medium text-[#38383899]">
                  {attempts} Allowed Attempts
                </Text>
              </Box>
              <Box className="flex space-x-1">
                <Points />
                <Text className="text-[13px] mt-[2px] font-medium text-[#38383899]">
                  {points} points
                </Text>
              </Box>
              <Box className="flex space-x-1">
                <IconReportSearch
                  className="text-primary w-[16px] "
                  stroke={2}
                />
                <Text className="text-[13px] mt-[2px] font-medium text-[#38383899]">
                  {questions} Questions
                </Text>
              </Box>
              <Box className="flex space-x-1">
                <Calendar />
                <Text className="text-[13px] mt-[2px] font-medium text-[#38383899]">
                  {createdAt}
                </Text>
              </Box>
            </Box>
          </Box>
        </Box>
        <Box className="flex flex-row items-start ">
          <ActionIcon
            size={42}
            variant="default"
            className="border-none bg-transparent"
            onClick={handleQuizAnalytics}
          >
            <QuizAnalytics />
          </ActionIcon>
          <ActionIcon
            size={42}
            variant="default"
            className="border-none bg-transparent"
            onClick={handleEdit}
          >
            <IconEdit className="stroke-[1.5]" />
          </ActionIcon>
          <ActionIcon
            size={42}
            variant="default"
            className="border-none bg-transparent"
            onClick={handleQuizViews}
          >
            <IconEye className="stroke-[1.5]" />
          </ActionIcon>
          <ActionIcon
            size={42}
            variant="default"
            className="border-none bg-transparent"
            loading={isDeleteLoading}
            onClick={openDeleteModal}
          >
            <IconTrash className="stroke-[1.5] text-[#F93055CC]" />
          </ActionIcon>
        </Box>
      </Box>

      <DeleteConfirmationModal
        isOpen={isDeleteModalOpen}
        onClose={closeDeleteModal}
        onConfirm={handleDelete}
        isLoading={isDeleteLoading}
      />
    </Card>
  );
};

export default QuizCards;
