import { Box, Button, Divider, Group, Modal } from "@mantine/core";
import { useForm } from "@mantine/form";
import { useEffect, useState } from "react";
import ImageUploadComponent from "../../../Courses/components/createCourseModal/components/ImageUpload";
import { CustomTextInput } from "../../../Courses/components/createCourseModal/components/CustomInput";
import CustomRichTextEditor from "../../../../../components/CustomRichTextEditor";
import { useNavigate } from "react-router-dom";
import { useMutation } from "@tanstack/react-query";
import { api } from "../../../../../config/api";
import { API_URL } from "../../../../../config";
import {
  showErrorNotification,
  showSuccessNotification,
} from "../../../../../components/CustomToast";

const CreateQuiz = ({ opened, onClose, quizData = null }) => {
  const [quizImage, setQuizImage] = useState(null);

  const navigate = useNavigate();

  console.log("quiz data ----------->", quizData);

  // Initialize form with useForm
  const form = useForm({
    initialValues: {
      quizImage: quizData?.quizImage || "",
      name: quizData?.name || "",
      description: quizData?.description || "",
      certificateDescription: quizData?.certificateDescription || "",
    },

    validate: {
      name: (value) =>
        !value || value.length < 3
          ? "Title must be at least 3 characters"
          : null,
      description: (value) =>
        !value || value.length < 10
          ? "Description must be at least 10 characters"
          : null,
      certificateDescription: (value) =>
        !value || value.length < 10
          ? "Certificate description must be at least 10 characters"
          : null,
    },
  });

  useEffect(() => {
    if (quizData && opened) {
      form.setValues({
        quizImage: quizData?.quizImage || "",
        name: quizData?.name || quizData?.title || "",
        description: quizData?.description || "",
        certificateDescription: quizData?.certificateDescription || "",
      });
    }
    if (!opened) {
      form.reset();
    }
  }, [opened, quizData]);

  const { mutateAsync: createQuiz, isLoading: isQuizCreationInProgress } =
    useMutation({
      mutationKey: ["createQuiz", quizImage],
      mutationFn: async (values) => {
        const formData = new FormData();
        formData.append("payload", JSON.stringify(values));
        if (quizImage) {
          formData.append("file", quizImage);
        }
        const res = await api.post(`${API_URL}/quiz/`, formData, {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        });
        return res.data;
      },
      onSuccess: () => {
        showSuccessNotification("Quiz created successfully");
      },
      onError: () => {
        showErrorNotification("Failed to create quiz");
      },
    });

  const { mutateAsync: editQuiz, isPending: isQuizUpdateInProgress } =
    useMutation({
      mutationKey: ["editQuiz", quizImage, quizData],
      mutationFn: async (values) => {
        console.log(values);
        const formData = new FormData();
        formData.append("payload", JSON.stringify(values));
        if (quizImage) {
          formData.append("file", quizImage);
        }
        const res = await api.put(
          `${API_URL}/quiz/${quizData?._id}`,
          formData,
          {
            headers: {
              "Content-Type": "multipart/form-data",
            },
          }
        );
        return res.data;
      },
      onSuccess: () => {
        showSuccessNotification("Course updated successfully");
      },
      onError: () => {
        showErrorNotification("Failed to update course");
      },
    });

  const handleSubmit = async (values) => {
    if (form.validate().hasErrors) {
      return;
    }
    // Perform submit actions
    console.log("Form values:", values);
    console.log("Quiz image:", quizImage);
    if (quizData) {
      await editQuiz(values);
      navigate(`/quizzes-creation/${quizData?._id}`);
    } else {
      const res = await createQuiz(values);

      const { _id } = res.data;
      navigate(`/quizzes-creation/${_id}`);
    }
    handleClose();
  };

  const handleClose = () => {
    form.reset();
    onClose();
  };

  return (
    <Modal
      opened={opened}
      onClose={onClose}
      size="xl"
      radius="md"
      withCloseButton={false}
      styles={{
                content: {
                  backgroundColor: "#1A1A1B",
                  color: "#d1d5db",
                  border: "1px solid #4b4b4b",
                },
                header: {
                  backgroundColor: "#1A1A1B",
                  color: "#fff",
                  borderBottom: "1px solid #4b4b4b",
                },
                title: {
                  color: "#fff",
                  fontWeight: 600,
                },
                body: {
                  backgroundColor: "#1A1A1B",
                  color: "#d1d5db",
                },
                close: {
                  color: "#d1d5db",
                  "&:hover": { backgroundColor: "#3a3a3a", borderRadius: "50%" },
                },
              }}
    >
      <div className="flex justify-between items-start mb-4">
        <div>
          <h2 className="text-2xl font-semibold text-white">
            {quizData ? "Update Quiz" : "Create Quiz"}
          </h2>
          <p className="text-sm text-gray-300">
            Please add thumbnail, Quiz name & Description below
          </p>
        </div>
        <button
          onClick={handleClose}
          className="text-gray-300 hover:text-white p-2 rounded-full hover:bg-[#3a3a3a]"
        >
          ✕
        </button>
      </div>
      <Divider />

      <form onSubmit={form.onSubmit(handleSubmit)}>
        <Box>
          <Group className="my-6" align="center">
            <ImageUploadComponent
              initialImage={quizData?.quizImage || ""}
              onFileSelect={(file) => setQuizImage(file)}
            />
          </Group>
          <CustomTextInput
            label="Quiz Title"
            placeholder="Your quiz title..."
            {...form.getInputProps("name")}
            maxLength={100}
            styles={{
              label: { color: "white" },
              input: {
                backgroundColor: "#3a3a3a",
                color: "white",
                borderColor: "#4b4b4b",
                "&:focus": { borderColor: "#427A8A", outline: "none" },
              },
              error: { color: "#ff4d4d" },
            }}
          />
          <CustomRichTextEditor
            label="Quiz Description"
            value={form.values.description}
            onChange={(value) => form.setFieldValue("description", value)}
            error={form.errors.description}
          />
          <CustomRichTextEditor
            label="Certificate Description"
            value={form.values.certificateDescription}
            onChange={(value) =>
              form.setFieldValue("certificateDescription", value)
            }
            error={form.errors.certificateDescription}
          />
        </Box>
        <div className="flex justify-between mt-6">
          <Button variant="outline" className="mr-2" onClick={handleClose}>
            Cancel
          </Button>
          <Button
            type="submit"
            className="!bg-[var(--primaryBlue)] hover:!bg-[var(--primaryBlue)] text-white"
            loading={isQuizCreationInProgress || isQuizUpdateInProgress}
            loaderProps={{ type: "dots" }}
          >
            {quizData ? "Update Quiz" : "Create Quiz"}
          </Button>
        </div>
      </form>
    </Modal>
  );
};

export default CreateQuiz;
