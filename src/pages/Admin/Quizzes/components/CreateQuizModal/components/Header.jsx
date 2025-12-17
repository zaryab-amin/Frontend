import {
  ActionIcon,
  Alert,
  Box,
  Button,
  Flex,
  Image,
  Modal,
  Select,
  Text,
} from "@mantine/core";
import {
  IconArrowLeft,
  IconChevronDown,
  IconCreditCard,
  IconEdit,
} from "@tabler/icons-react";
import TabNavigation from "./TabNavigation";
import DOMPurify from "dompurify";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import PublishModal from "../../PublishModal";
import { useMutation } from "@tanstack/react-query";
import {
  showErrorNotification,
  showSuccessNotification,
} from "../../../../../../components/CustomToast";
import { api } from "../../../../../../config/api";
import { API_URL } from "../../../../../../config";
import IconEditPurple from "../../../../../../assets/assets/IconEditPurple.svg";
import CreateQuiz from "..";
import { useDisclosure } from "@mantine/hooks";
import { useAcademyStore } from "../../../../../../store/useStore";

const Header = ({
  quiz,
  activeTab,
  handleChangeTab,
  title,
  description,
  quizId,
  refetch,
}) => {
  const [
    openedCreateQuizModal,
    { close: closeCreateQuizModal, open: openCreateQuizModal },
  ] = useDisclosure(false);
  const navigate = useNavigate();
  const [isPublishModalOpen, setIsPublishModalOpen] = useState(false);
  const [showStripeModal, setShowStripeModal] = useState(false);

  const { user } = useAcademyStore();

  const { mutateAsync: publishQuiz, isLoading: isPublishLoading } = useMutation(
    {
      mutationKey: ["publishQuiz"],
      mutationFn: async (values) => {
        const res = await api.put(`${API_URL}/quiz/publish`, values);
        return res.data;
      },
      onSuccess: () => {
        showSuccessNotification("Quiz Published successfully");
      },
      onError: () => {
        showErrorNotification("Failed to publish quiz");
      },
    }
  );

  const { mutateAsync: unpublishQuiz, isLoading: isUnpublishLoading } =
    useMutation({
      mutationKey: ["unpublishQuiz"],
      mutationFn: async (values) => {
        const res = await api.put(`${API_URL}/quiz/unpublish`, values);
        return res.data;
      },
      onSuccess: () => {
        showSuccessNotification("Quiz Published successfully");
      },
      onError: () => {
        showErrorNotification("Failed to publish quiz");
      },
    });

  const { mutateAsync: updateQuizPrivacy } = useMutation({
    mutationKey: ["updateQuizPrivacy"],
    mutationFn: async (payload) => {
      const res = await api.put(
        `${API_URL}/quiz/updateQuizPrivacy/${payload.id}`,
        payload.values
      );
      return res.data;
    },
    onSuccess: () => {
      showSuccessNotification("Course privacy updated successfully");
    },
    onError: () => {
      showErrorNotification("Failed to update course privacy");
    },
  });

  const toggleQuizPrivacy = async (privacy) => {
    await updateQuizPrivacy({
      id: quiz?._id,
      values: {
        quizPrivacy: privacy,
      },
    });
    refetch();
  };

  const handleSaveTemplate = () => {
    console.log("Saving as template...");
  };

  const handlePublish = async () => {
    const body = {
      quizId: quizId,
    };
    await publishQuiz(body);
    refetch();
  };

  const handleUnpublish = async () => {
    const body = {
      quizId: quizId,
    };
    await unpublishQuiz(body);
    refetch();
  };

  const handleBack = () => {
    navigate(-1)
  };
  const handleQuizViews = () => {
    navigate(`/quiz-views/${quiz._id}`);
  };

  const handlePublishQuiz = () => {
    setIsPublishModalOpen(true);
  };
  return (
     <Box className="pt-8 px-8 bg-[#121416] text-[#E4E4E4] w-full border-b border-[#3A3A3A]">
      <Flex className="justify-between items-center mb-6">
        <Flex align="center" gap={10}>
          <IconArrowLeft
            className="cursor-pointer text-[#E4E4E4]"
            onClick={handleBack}
          />
          <Text className="text-2xl font-semibold">Create Quiz</Text>
        </Flex>
        <Flex align="center" gap={10}>
          <Select
            rightSection={<IconChevronDown size={16} />}
            data={[
              { value: "private", label: "Private" },
              { value: "public", label: "Public" },
              { value: "organization", label: "Organization" },
            ]}
            value={quiz?.quizPrivacy}
            onChange={(v) => togglePrivacy(v)}
            classNames={{
              input:
                "bg-[#1E1E22] border border-[#3A3A3A] text-[#E4E4E4] rounded-md",
              dropdown: "bg-[#1E1E22] text-[#E4E4E4]",
              item: "hover:bg-[#2A2A2E]",
            }}
          />
          <Button
            onClick={handlePublishQuiz}
            className="!bg-[var(--primaryBlue)] text-white font-medium"
          >
            {quiz?.isPublished ? "Unpublish Quiz" : "Publish Quiz"}
          </Button>
          <Button
            variant="outline"
            className="!border-[#3A3A3A] text-[#E4E4E4] hover:!bg-[#1E1E22]"
          >
            Preview Quiz
          </Button>
        </Flex>
      </Flex>

      <Box className="mt-4">
        <Flex align="center" gap={6}>
          <Text className="text-xl font-semibold">{title}</Text>
          <ActionIcon variant="transparent" onClick={openCreateQuizModal}>
            <IconEdit />
          </ActionIcon>
        </Flex>
        <Text
          className="text-sm text-[#A9A9A9] mt-1"
          dangerouslySetInnerHTML={{
            __html: DOMPurify.sanitize(description),
          }}
        />
      </Box>

      <Box className="mt-6">
        <TabNavigation activeTab={activeTab} handleChangeTab={handleChangeTab} />
      </Box>

      <PublishModal
        isOpen={isPublishModalOpen}
        onClose={() => setIsPublishModalOpen(false)}
        loading={isPublishLoading || isUnpublishLoading}
        onPublish={publishQuiz}
        onUnpublish={unpublishQuiz}
        isPublished={quiz?.isPublished}
        user={user}
        setShowStripeModal={setShowStripeModal}
      />

      <CreateQuiz
        quizData={quiz}
        opened={openedCreateQuizModal}
        onClose={closeCreateQuizModal}
      />

      <Modal
        opened={showStripeModal}
        onClose={() => setShowStripeModal(false)}
        title="Connect Stripe to Publish"
        size="md"
        classNames={{
          content: "bg-[#1E1E22] text-[#E4E4E4]",
        }}
      >
        <Text>Stripe connection required...</Text>
      </Modal>
    </Box>
  );
};

export default Header;
