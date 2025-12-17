import {
  Box,
  Group,
  Text,
  ActionIcon,
  Select,
  TextInput,
  Button,
} from "@mantine/core";
import {
  IconTrash,
  IconHelpOctagonFilled,
  IconCheck,
  IconSquareCheckFilled,
  IconCircleHalf2,
  IconDeviceFloppy,
  IconCopy,
  IconPlus,
} from "@tabler/icons-react";
import { useState, useEffect } from "react";
import YesNoToggle from "./YesNoToggle";
import MCQS from "./MCQS";
import { generateRandomCharacters } from "../../../../../../utils";
import { useForm } from "@mantine/form";
import { useMutation } from "@tanstack/react-query";
import { api } from "../../../../../../config/api";
import { API_URL } from "../../../../../../config";
import {
  showErrorNotification,
  showSuccessNotification,
} from "../../../../../../components/CustomToast";
import DeleteConfirmationModal from "../../DeleteModal";

const iconProps = {
  stroke: 1.5,
  color: "currentColor",
  opacity: 0.6,
  size: 18,
};

const icons = {
  "yes/no": (
    <IconCircleHalf2 className="text-[#42728A]" stroke={2} {...iconProps} />
  ),
  mcqs: <IconSquareCheckFilled className="text-[#42728A]" {...iconProps} />,
};

const renderSelectOption = ({ option, checked }) => (
  <Group flex="1" gap="xs">
    {icons[option.value]}
    {option.label}
    {checked && (
      <IconCheck style={{ marginInlineStart: "auto" }} {...iconProps} />
    )}
  </Group>
);

const QuestionDetail = ({
  question,
  onUpdateQuestion,
  onDelete,
  quizId,
  refetch,
  questionNumber,
  onAddQuestion,
  totalQuestions,
}) => {
  const [questionType, setQuestionType] = useState(question.type || "yes/no");
  const [error, setError] = useState("");
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);

  const { mutateAsync: addQuestionToQuiz, isLoading: isAddLoading } =
    useMutation({
      mutationKey: ["addQuestionsToQuiz"],
      mutationFn: async (values) => {
        const res = await api.post(
          `${API_URL}/quiz/question/${quizId}`,
          values
        );
        return res.data;
      },
      onSuccess: () => {
        showSuccessNotification("Quiz added successfully");
      },
      onError: () => {
        showErrorNotification("Failed to add quiz");
      },
    });

  const { mutateAsync: copyQuestionToQuiz, isLoading: isCopyLoading } =
    useMutation({
      mutationKey: ["cloneQuestionsToQuiz"],
      mutationFn: async (values) => {
        const res = await api.post(
          `${API_URL}/quiz/question/clone/${quizId}`,
          values
        );
        return res.data;
      },
      onSuccess: () => {
        showSuccessNotification("Quiz added successfully");
      },
      onError: () => {
        showErrorNotification("Failed to add quiz");
      },
    });

  const { mutateAsync: updateQuestion, isLoading: isUpdateLoading } =
    useMutation({
      mutationKey: ["updateQuestion"],
      mutationFn: async (values) => {
        const res = await api.put(`${API_URL}/quiz/question/${quizId}`, values);
        return res.data;
      },
      onSuccess: () => {
        showSuccessNotification("Question updated successfully");
      },
      onError: () => {
        showErrorNotification("Failed to update question");
      },
    });

  const { mutateAsync: deleteQuestion, isLoading: isDeleteLoading } =
    useMutation({
      mutationKey: ["deleteQuestion"],
      mutationFn: async () => {
        if (!question._id) {
          return null;
        }
        const res = await api.delete(
          `${API_URL}/quiz/${quizId}/${question._id}`
        );
        return res.data;
      },
      onSuccess: () => {
        showSuccessNotification("Question deleted successfully");
        refetch();
        setIsDeleteModalOpen(false);
      },
      onError: (error) => {
        console.error("Error deleting question:", error);
        showErrorNotification(
          error?.response?.data?.message || "Failed to delete question"
        );
        setIsDeleteModalOpen(false);
      },
    });

  const form = useForm({
    initialValues: {
      question_number: question.id || 0,
      question: question.title || "",
      questionType: question.type || "yes/no",
      options: question.options || [],
      correctOption: question.correctOption || [],
      descriptiveAnswers: question.descriptiveAnswers || [],
    },
  });

  // Add this effect to update form when question changes
  useEffect(() => {
    if (question) {
      form.setValues({
        question_number: question.id || 0,
        question: question.title || "",
        questionType: question.type || "yes/no",
        options: question.options || [],
        correctOption: question.correctOption || [],
        descriptiveAnswers: question.descriptiveAnswers || [],
      });
      setQuestionType(question.type || "yes/no");
    }
  }, [question._id]);

  useEffect(() => {
    if (!question.type) {
      onUpdateQuestion(question.id, { type: "yes/no" });
    }
  }, [question.id, question.type, onUpdateQuestion]);

  const handleQuestionTextChange = (e) => {
    const newValue = e.target.value;
    form.setFieldValue("question", newValue);
    onUpdateQuestion(question.id, { title: newValue });
  };

  const handleQuestionTypeChange = (type) => {
    setQuestionType(type);
    form.setFieldValue("questionType", type);

    const defaultOptions =
      type === "yes/no"
        ? [
            { optionId: `option-${generateRandomCharacters(6)}`, value: "Yes" },
            { optionId: `option-${generateRandomCharacters(6)}`, value: "No" },
          ]
        : [];

    form.setFieldValue("options", defaultOptions);
    form.setFieldValue("correctOption", []);
    onUpdateQuestion(question.id, {
      type,
      options: defaultOptions,
      correctOption: [],
    });
  };

  const handleSaveOrUpdate = async () => {
    if (!form.values.question?.trim()) {
      setError("Question text is required");
      return;
    }

    if (!form.values.correctOption || form.values.correctOption.length === 0) {
      showErrorNotification("Please select a correct option before saving");
      return;
    }

    const questionData = {
      question_number: form.values.question_number,
      question: form.values.question,
      questionType: form.values.questionType,
      options: form.values.options,
      correctOption: form.values.correctOption,
      isMultipleAnswer: form.values.correctOption?.length > 1,
      descriptiveAnswers: form.values.descriptiveAnswers || [],
      ...(question._id && { questionId: question._id }),
    };

    try {
      if (question._id) {
        await updateQuestion(questionData);
      } else {
        const response = await addQuestionToQuiz(questionData);
        questionData._id = response.question._id;
      }
      refetch();
      onUpdateQuestion(question.id, questionData);
      setError("");
    } catch (error) {
      console.error("Error saving/updating question:", error);
    }
  };

  const handleSaveQuestion = async (formValues) => {
    if (!formValues.question?.trim()) {
      setError("Question text is required");
      return;
    }

    if (!form.values.correctOption || form.values.correctOption.length === 0) {
      // setError("Please select a correct option before saving");
      showErrorNotification("Please select a correct option before saving");
      return;
    }

    const questionData = {
      question_number: form.values.question_number,
      question: form.values.question,
      questionType: form.values.questionType,
      options: form.values.options,
      correctOption: form.values.correctOption,
      isMultipleAnswer: form.values.correctOption?.length > 1,
      descriptiveAnswers: form.values.descriptiveAnswers || [],
    };

    const response = await addQuestionToQuiz(questionData);
    refetch();
    onUpdateQuestion(question.id, questionData);
    setError("");
  };

  const handleCopyQuestion = async () => {
    try {
      const questionData = {
        questionId: question._id,
      };

      await copyQuestionToQuiz(questionData);
      refetch();
    } catch (error) {
      console.error("Error copying question:", error);
    }
  };

  const handleDeleteQuestion = async () => {
    if (!question._id) {
      // For unsaved questions, just remove from local state
      onDelete(question.id);
      setIsDeleteModalOpen(false);
    } else {
      // For saved questions, proceed with API deletion
      try {
        await deleteQuestion();
      } catch (error) {
        console.error("Error in handleDeleteQuestion:", error);
      }
    }
  };

  const openDeleteModal = () => {
    if (!question._id) {
      handleDeleteQuestion();
    } else {
      setIsDeleteModalOpen(true);
    }
  };
  const closeDeleteModal = () => setIsDeleteModalOpen(false);

 return (
  <Box className="w-full rounded-3xl border border-borderGray bg-bgDarkGrey">
    <Box className="bg-[#2a2a2a] py-[4%] px-[4%] flex justify-between rounded-t-3xl">
      <Group>
        <IconHelpOctagonFilled size={20} className="text-primaryBlue" />
        <Text className="text-lg font-semibold">
          Question {questionNumber + 1}
        </Text>
        <Select
          data={[
            { value: "yes/no", label: "Yes/No" },
            { value: "mcqs", label: "Multiple Choice" },
          ]}
          allowDeselect={false}
          value={form.values.questionType}
          onChange={handleQuestionTypeChange}
          renderOption={renderSelectOption}
          leftSection={icons[form.values.questionType]}
          classNames={{
            input: "bg-bgDarkGrey text-E4E4E4 border border-borderGray",
            dropdown: "bg-bgDarkGrey text-E4E4E4 border border-borderGray",
            item: "text-E4E4E4 hover:bg-[#333333]",
          }}
        />
      </Group>
      <Group spacing="xs">
        <ActionIcon
          aria-label="Copy question"
          variant="transparent"
          onClick={handleCopyQuestion}
          loading={isCopyLoading}
          title="Copy question"
        >
          <IconCopy size={20} className="text-E4E4E4" />
        </ActionIcon>
        <ActionIcon
          aria-label={question._id ? "Update question" : "Save question"}
          variant="transparent"
          onClick={handleSaveOrUpdate}
          loading={isUpdateLoading || isAddLoading}
          title={question._id ? "Update question" : "Save question"}
        >
          <IconDeviceFloppy size={20} className="text-primaryBlue" />
        </ActionIcon>
        <ActionIcon
          aria-label="Delete question"
          variant="transparent"
          onClick={openDeleteModal}
          title="Delete question"
        >
          <IconTrash size={20} className="text-[#F93055CC]" />
        </ActionIcon>
      </Group>
    </Box>

    <Box className="py-[2%] px-[4%] mt-6">
      <Box className="mb-6">
        <TextInput
          label="Question"
          placeholder="Write your question here..."
          radius="md"
          size="lg"
          value={form.values.question}
          onChange={handleQuestionTextChange}
          error={error}
          styles={{
            input: {
              backgroundColor: "#1E1E22",
              border: "1px solid #3a3a3a",
              color: "#E4E4E4",
              padding: "12px 16px",
            },
            label: {
              color: "#E4E4E4",
              fontWeight: 500,
              fontSize: "13px",
              marginBottom: "8px",
            },
          }}
        />
      </Box>

      <Box>
        {questionType === "yes/no" ? (
          <YesNoToggle
            form={form}
            onSave={handleSaveQuestion}
            isLoading={isAddLoading}
          />
        ) : questionType === "mcqs" ? (
          <MCQS
            form={form}
            onSave={handleSaveQuestion}
            isLoading={isAddLoading}
          />
        ) : null}
      </Box>
    </Box>

    {totalQuestions === questionNumber + 1 && (
      <Box className="py-[2%] px-[4%]">
        <Button
          leftSection={<IconPlus />}
          onClick={onAddQuestion}
          className="bg-primaryBlue hover:bg-[#5299ab] text-E4E4E4 rounded-xl"
        >
          Add New Question
        </Button>
      </Box>
    )}

    <DeleteConfirmationModal
      isOpen={isDeleteModalOpen}
      onClose={closeDeleteModal}
      onConfirm={handleDeleteQuestion}
      isLoading={isDeleteLoading}
    />
  </Box>
);

};

export default QuestionDetail;
