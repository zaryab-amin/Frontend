import { useEffect, useState } from "react";
import {
  Accordion,
  Box,
  Button,
  Group,
  Text,
  TextInput,
  ActionIcon,
  FileInput,
  Stack,
  Flex,
  Image,
  NumberInput,
} from "@mantine/core";
import { IconPlus, IconCheck, IconEdit, IconCopy, IconNotes, IconGripVertical, IconCircleCheckFilled } from "@tabler/icons-react";
import CustomRichTextEditor from "../../../../../../components/CustomRichTextEditor";
import { useForm, zodResolver } from "@mantine/form";
import { courseCreationSchema } from "../course.schema";
import {
  showErrorNotification,
  showSuccessNotification,
} from "../../../../../../components/CustomToast";
import { useMutation } from "@tanstack/react-query";
import { api } from "../../../../../../config/api";
import { API_URL } from "../../../../../../config";
import ExistingQuizzesTable from "../../../../Quizzes/components/ExistingQuizzesTable";
import AddQuestion from "../../../../Quizzes/components/AddQuestion";
import { generateRandomCharacters } from "../../../../../../utils";
import IconDocument from "../../../../../../assets/assets/IconDocument.svg";
import IconEdit2 from "../../../../../../assets/assets/IconEdit.svg";
import IconClone from "../../../../../../assets/assets/IconClone.svg";
import IconDelete from "../../../../../../assets/assets/IconDelete.svg";
import IconCircleCheck from "../../../../../../assets/assets/IconCheckCircle.svg";
import IconVideoLecture from "../../../../../../assets/assets/IconVideoLecture.svg";
import IconTextLecture from "../../../../../../assets/assets/IconTextLecture.svg";
import IconMCQs from "../../../../../../assets/assets/IconMCQs.svg";
import IconYesNo from "../../../../../../assets/assets/IconYesNo.svg";
import { getRandomPlaceholderImage } from "../../../../../../utils/randomPlaceholderImage";
import VideoTable from "../../VideoTable";
import { DragDropContext, Droppable, Draggable } from "react-beautiful-dnd";
import "./../style.module.css"

const DynamicAccordion = ({ course }) => {
  const [editModuleId, setEditModuleId] = useState("");
  const [editLectureId, setEditLectureId] = useState("");
  const [lectureTitle, setLectureTitle] = useState("");
  const [showLectureEditContent, setShowLectureEditContent] = useState({});
  const [lectureType, setLectureType] = useState("");
  const [selectedFile, setSelectedFile] = useState(null);
  const [selectedDocument, setSelectedDocument] = useState(null);
  const [lectureContentEditId, setLectureContentEditId] = useState("");
  const [quizEditId, setQuizEditId] = useState("");
  const [quizType, setQuizType] = useState("new");
  const [showAddCurriculumBtn, setShowAddCurriculumBtn] = useState("");
  const [openModules, setOpenModules] = useState([]);
  const [openLectures, setOpenLectures] = useState([]);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [isProcessing, setIsProcessing] = useState(false);
  const [isInitialMount, setIsInitialMount] = useState(true);

  const form = useForm({
    initialValues: {
      modules: [],
    },
    validate: zodResolver(courseCreationSchema()),
  });

  useEffect(() => {
    form.setFieldValue("modules", course?.modules);
  }, [course]);

  const { mutateAsync: addModule, isLoading: isModulePending } = useMutation({
    mutationKey: ["addModule"],
    mutationFn: async (values) => {
      const res = await api.post(
        `${API_URL}/courseModule/addCourseModule`,
        values
      );
      return res.data;
    },
    onSuccess: () => {
      showSuccessNotification("Module created successfully");
    },
    onError: () => {
      showErrorNotification("Failed to create module");
    },
  });

  const { mutateAsync: cloneModule, isLoading: isModuleClonePending } =
    useMutation({
      mutationKey: ["cloneModule"],
      mutationFn: async (values) => {
        const res = await api.post(
          `${API_URL}/courseModule/clone/${values.id}`,
          values.payload
        );
        return res.data;
      },
      onSuccess: () => {
        showSuccessNotification("Module cloned successfully");
      },
      onError: () => {
        showErrorNotification("Failed to clone module");
      },
      // courseModule/clone
    });

  const { mutateAsync: updateModule, isLoading: isModuleUpdatePending } =
    useMutation({
      mutationKey: ["updateModule"],
      mutationFn: async (payload) => {
        const res = await api.put(
          `${API_URL}/courseModule/updateCourseModule/${payload.id}`,
          payload.values
        );
        return res.data;
      },
      onSuccess: () => {
        showSuccessNotification("Module updated successfully");
      },
      onError: () => {
        showErrorNotification("Failed to update module");
      },
    });

  const { mutateAsync: deleteModule, isLoading: isModuleDeletePending } =
    useMutation({
      mutationKey: ["deleteModule"],
      mutationFn: async (payload) => {
        const res = await api.delete(
          `${API_URL}/courseModule/${payload?.courseId}/${payload?.moduleId}`
        );
        return res.data;
      },
      onSuccess: () => {
        showSuccessNotification("Module deleted successfully");
      },
      onError: () => {
        showErrorNotification("Failed to delete module");
      },
    });

  const { mutateAsync: addLecture, isLoading: isLecturePending } = useMutation({
    mutationKey: ["addLecture"],
    mutationFn: async (values) => {
      const res = await api.post(
        `${API_URL}/courseLecture/addCourseLecture`,
        values
      );
      return res.data;
    },
    onSuccess: () => {
      showSuccessNotification("Lecture added successfully");
    },
    onError: () => {
      showErrorNotification("Failed to add lecture");
    },
  });

  const { mutateAsync: updateLecture, isLoading: isLectureUpdatePending } =
    useMutation({
      mutationKey: ["updateLecture"],
      mutationFn: async (values) => {
        const formData = new FormData();
        formData.append("payload", JSON.stringify(values.payload));
        if (values.videoSrc) {
          formData.append("file", values.videoSrc);
        }
        if (values.document) {
          formData.append("document", values.document);
        }

        // Create a custom axios request with upload progress tracking
        const res = await api.put(
          `${API_URL}/courseLecture/updateCourseLecture/${values?.lectureId}`,
          formData,
          {
            headers: {
              "Content-Type": "multipart/form-data",
            },
            onUploadProgress: (progressEvent) => {
              const percentCompleted = Math.round(
                (progressEvent.loaded * 100) / progressEvent.total
              );
              setUploadProgress(percentCompleted);

              // When we reach 100% uploaded, switch to processing state
              if (percentCompleted === 100) {
                setIsProcessing(true);
              }
            },
          }
        );

        return res.data;
      },
      onSuccess: () => {
        showSuccessNotification("Lecture updated successfully");
        setUploadProgress(0); // Reset progress when complete
        setIsProcessing(false); // Reset processing state
      },
      onError: () => {
        showErrorNotification("Failed to update lecture");
        setUploadProgress(0); // Reset progress on error
        setIsProcessing(false); // Reset processing state
      },
    });

  const { mutateAsync: deleteLecture, isLoading: isLectureDeletePending } =
    useMutation({
      mutationKey: ["deleteLecture"],
      mutationFn: async (payload) => {
        const res = await api.delete(
          `${API_URL}/courseLecture/${payload?.courseId}/${payload?.lectureId}`
        );
        return res.data;
      },
      onSuccess: () => {
        showSuccessNotification("Lecture deleted successfully");
      },
      onError: () => {
        showErrorNotification("Failed to delete lecture");
      },
    });

  const {
    mutateAsync: deleteLectureVideo,
    isLoading: isLectureVideoDeletePending,
  } = useMutation({
    mutationKey: ["deleteLectureVideo"],
    mutationFn: async (payload) => {
      const res = await api.delete(
        `${API_URL}/courseLecture/${payload?.courseId}/${payload?.lectureId}/${payload?.videoId}`
      );
      return res.data;
    },
    onSuccess: () => {
      showSuccessNotification("Lecture video deleted successfully");
    },
    onError: () => {
      showErrorNotification("Failed to delete lecture video");
    },
  });

  const {
    mutateAsync: deleteLectureDocument,
    isLoading: isLectureDocumentDeletePending,
  } = useMutation({
    mutationKey: ["deleteLectureDocument"],
    mutationFn: async (payload) => {
      const res = await api.delete(
        `${API_URL}/courseLecture/${payload?.courseId}/${payload?.lectureId}/${payload?.documentId}/document`
      );
      return res.data;
    },
    onSuccess: () => {
      showSuccessNotification("Lecture document deleted successfully");
    },
    onError: () => {
      showErrorNotification("Failed to delete lecture document");
    },
  });

  const { mutateAsync: addExistingQuiz } = useMutation({
    mutationKey: ["addExistingQuiz"],
    mutationFn: async (values) => {
      const payload = { courseId: values.courseId, quizId: values.quizId };
      const res = await api.post(
        `${API_URL}/quiz/addQuiz/${values.lectureId}`,
        payload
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

  const { mutateAsync: addQuestionToCourseQuiz } = useMutation({
    mutationKey: ["addQuestionsToCourseQuiz"],
    mutationFn: async (values) => {
      const res = await api.post(
        `${API_URL}/quiz/addQuestion/${values.courseId}/${values.lectureId}`,
        values.payload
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

  const { mutateAsync: updateCourseQuizQuestion } = useMutation({
    mutationKey: ["updateCourseQuizQuestion"],
    mutationFn: async (values) => {
      const res = await api.put(
        `${API_URL}/quiz/updateQuestion/${values.courseId}/${values.lectureId}`,
        values.payload
      );
      return res.data;
    },
    onSuccess: () => {
      showSuccessNotification("Quiz updated successfully");
    },
    onError: () => {
      showErrorNotification("Failed to update quiz");
    },
  });

  useEffect(() => {
    if (isInitialMount && course?.modules) {
      form.setFieldValue("modules", course?.modules);
      setIsInitialMount(false); // Prevent further resets
    }
  }, [course, isInitialMount]);

  // Mutation definitions remain unchanged (addModule, updateModule, etc.)

  const { mutateAsync: updateModuleOrder } = useMutation({
    mutationKey: ["updateModuleOrder"],
    mutationFn: async (payload) => {
      const res = await api.put(`${API_URL}/courseModule/updateOrder`, payload);
      return res.data;
    },
    onSuccess: () => {
      showSuccessNotification("Module order updated successfully");
    },
    onError: () => {
      showErrorNotification("Failed to update module order");
    },
  });

  const { mutateAsync: updateLectureOrder } = useMutation({
    mutationKey: ["updateLectureOrder"],
    mutationFn: async (payload) => {
      const res = await api.put(`${API_URL}/courseLecture/updateOrder`, payload);
      return res.data;
    },
    onSuccess: () => {
      showSuccessNotification("Lecture order updated successfully");
    },
    onError: () => {
      showErrorNotification("Failed to update lecture order");
    },
  });

  const handleDragEnd = async (result) => {
  const { source, destination, draggableId, type } = result;

  console.log("Drag End:", { source, destination, draggableId, type });

  if (!destination || (source.droppableId === destination.droppableId && source.index === destination.index)) {
    return;
  }

  // Handle module reordering
  if (type === "module") {
    console.log("Reordering modules...");
    const modules = Array.from(form.values.modules);
    const [reorderedModule] = modules.splice(source.index, 1);
    modules.splice(destination.index, 0, reorderedModule);
    form.setFieldValue("modules", modules);

    const updatedOrder = modules.map((module, index) => ({
      id: module._id,
      order: index + 1,
    }));
    console.log("Updating module order:", updatedOrder);
    await updateModuleOrder({ courseId: course?._id, modules: updatedOrder });
  }
  // Handle lecture reordering
  else if (type === "lecture") {
    console.log("Reordering lectures...");
    const moduleId = source.droppableId.replace("lectures-", "");
    const moduleIndex = form.values.modules.findIndex((m) => m._id === moduleId);
    if (moduleIndex !== -1) {
      const lectures = Array.from(form.values.modules[moduleIndex].lectures);
      const [reorderedLecture] = lectures.splice(source.index, 1);
      lectures.splice(destination.index, 0, reorderedLecture);
      form.setFieldValue(`modules.${moduleIndex}.lectures`, lectures);

      const updatedOrder = lectures.map((lecture, index) => ({
        id: lecture._id,
        order: index + 1,
        moduleId: moduleId,
      }));
      console.log("Updating lecture order:", updatedOrder);
      await updateLectureOrder({ courseId: course?._id, lectures: updatedOrder });
    }
  }
};

  const addCourseModule = async () => {
    const order = form.values.modules?.length + 1;
    const moduleTitle = `Section ${order
      ?.toString()
      .padStart(2, "0")}: New Section`;
    const data = await addModule({
      moduleTitle,
      courseId: course?._id,
      order,
      creditHours: 0,
    });

    const newModule = {
      moduleId: data?.courseModule?.moduleId,
      moduleTitle: data?.courseModule?.moduleTitle,
      lectures: data?.courseModule?.lectures,
      _id: data?.courseModule?._id,
      creditHours: data?.courseModule?.creditHours,
      order,
    };
    form.insertListItem("modules", newModule);
  };

  const updateCourseModule = async (courseModule) => {
    await updateModule({
      id: courseModule?._id,
      values: {
        moduleTitle: courseModule?.moduleTitle,
        order: courseModule?.order,
        courseId: course?._id,
        creditHours: courseModule?.creditHours,
      },
    });

    setEditModuleId("");
  };

  const deleteCourseModule = async (courseModule, idx) => {
    setEditModuleId(courseModule?.moduleId);
    deleteModule({ moduleId: courseModule?._id, courseId: course?._id }).then(
      () => {
        form.removeListItem("modules", idx);
        setEditModuleId("");
      }
    );
  };

  const addModuleLecture = (type, courseModule) => {
    setLectureType(type);
    setShowLectureEditContent({
      sectionId: courseModule?.moduleId,
      visible: true,
    });
    // if (type === "Quiz") {
    //   setShowQuizInput(sectionId);
    // }
  };

  const handleAddLecture = async (courseModule, moduleIdx) => {
    const order = courseModule?.lectures.length + 1;
    const type = lectureType === "Quiz" ? "quiz" : lectureType === "Document" ? "documentLecture" : "lecture";
    const data = await addLecture({
      title: lectureTitle,
      order,
      lectureType: type,
      courseId: course?._id,
      moduleId: courseModule?._id,
    });

    const newLecture = {
      title: data?.lecture?.title,
      order: data?.lecture?.order,
      courseId: course?._id,
      moduleId: courseModule?._id,
      duration: 0,
      _id: data?.lecture?._id,
      lectureType: data?.lecture?.lectureType,
      videoSrc: null,
      document: null,
      lectureContent: null,
    };

    form.insertListItem(`modules.${moduleIdx}.lectures`, newLecture);

    setLectureTitle("");
    setShowLectureEditContent({});
    setShowAddCurriculumBtn("");
  };

  const updateCourseLecture = async (courseLecture, moduleId, moduleIdx, lectureIdx) => {
    const updatedData = await updateLecture({
      lectureId: courseLecture?._id,
      payload: {
        title: courseLecture?.title,
        order: courseLecture?.order,
        duration: courseLecture?.duration || 0,
        lectureType: courseLecture?.lectureType || "lecture",
        lectureContent: courseLecture?.lectureContent || "",
        courseId: course?._id,
        moduleId: moduleId,
      },
      videoSrc: selectedFile,
      document: selectedDocument,
    });

    setEditLectureId("");
    setLectureTitle("");
    setSelectedFile(null);
    setSelectedDocument(null);
    setLectureContentEditId("");

    const updatedLecture = {
      ...form.values.modules[moduleIdx].lectures[lectureIdx],
      videoSrc: updatedData?.videoLecture,
      document: updatedData?.document,
      lectureContent: updatedData?.lecture?.lectureContent,
      lectureType: updatedData?.lecture?.lectureType,
    };
    form.setFieldValue(`modules.${moduleIdx}.lectures.${lectureIdx}`, updatedLecture);

    return updatedData;
  };

  const deleteCourseLecture = async (lectureId, moduleIndex, lectureIndex) => {
    await deleteLecture({ lectureId, courseId: course?._id });
    form.removeListItem(`modules.${moduleIndex}.lectures`, lectureIndex);
  };

  const deleteCourseLectureVideo = async (
    videoId,
    lectureId,
    moduleIndex,
    lectureIndex
  ) => {
    await deleteLectureVideo({ lectureId, courseId: course?._id, videoId });
    const updatedLecture = {
      ...form.values.modules[moduleIndex].lectures[lectureIndex],
      videoSrc: null,
    };
    form.setFieldValue(
      `modules.${moduleIndex}.lectures.${lectureIndex}`,
      updatedLecture
    )};

  const deleteCourseLectureDocument = async (documentId, lectureId, moduleIndex, lectureIndex) => {
    await deleteLectureDocument({ lectureId, courseId: course?._id, documentId });
    const updatedLecture = {
      ...form.values.modules[moduleIndex].lectures[lectureIndex],
      document: null,
    };
    form.setFieldValue(`modules.${moduleIndex}.lectures.${lectureIndex}`, updatedLecture);
  };

  const handleFileChange = (file) => {
    setSelectedFile(file);
  };

  const handleDocumentChange = (file) => {
    setSelectedDocument(file);
  };

  const handleUploadClick = async (
    courseLecture,
    moduleId,
    lectureIdx,
    moduleIdx
  ) => {
    if (selectedFile || selectedDocument) {
      setUploadProgress(0); // Reset progress at the start
      setIsProcessing(false); // Reset processing state
      await updateCourseLecture(courseLecture, moduleId, moduleIdx, lectureIdx);
    }
    setSelectedFile(null);
    setSelectedDocument(null);
  };

  const handleAddExistingQuiz = async (
    lectureId,
    quizId,
    courseId,
    moduleIdx,
    lectureIdx
  ) => {
    const data = await addExistingQuiz({
      lectureId,
      quizId,
      courseId,
    });
    const updatedLecture = {
      ...form.values.modules[moduleIdx].lectures[lectureIdx],
      quiz: data?.quiz,
    };
    form.setFieldValue(
      `modules.${moduleIdx}.lectures.${lectureIdx}`,
      updatedLecture
    );
    setQuizEditId("");
  };

  const handleAddNewQuestion = (
    lectureId,
    moduleIdx,
    lectureIdx,
    questionType
  ) => {
    setQuizEditId(lectureId);
    const courseLecture = form.values.modules[moduleIdx].lectures[lectureIdx];
    const defaultOptions = [
      { optionId: `option-${generateRandomCharacters(6)}`, value: "Yes" },
      { optionId: `option-${generateRandomCharacters(6)}`, value: "No" },
    ];
    const updatedLecture = {
      ...courseLecture,
      quiz: {
        name: `Quiz: ${courseLecture?.title}`,
        questions: [
          {
            question_number: (courseLecture?.quiz?.questions?.length || 0) + 1,
            questionType,
            options: questionType === "yes/no" ? defaultOptions : [],
          },
        ],
      },
    };

    form.setFieldValue(
      `modules.${moduleIdx}.lectures.${lectureIdx}`,
      updatedLecture
    );
  };

  const handleAddQuestions = async (data, lectureId, moduleIdx, lectureIdx) => {
    const values = {
      courseId: course?._id,
      lectureId,
      payload: { ...data, isMultipleAnswer: data?.correctOption?.length > 1 },
    };
    const response = await addQuestionToCourseQuiz(values);

    const courseLecture = form.values.modules[moduleIdx].lectures[lectureIdx];
    const updatedLecture = {
      ...courseLecture,
      quiz: {
        ...response?.quiz,
        questions: [response?.question],
      },
    };

    form.setFieldValue(
      `modules.${moduleIdx}.lectures.${lectureIdx}`,
      updatedLecture
    );
    setQuizEditId("");
  };

  const handleUpdateQuestions = async (
    data,
    quizId,
    questionId,
    lectureId,
    moduleIdx,
    lectureIdx
  ) => {
    const values = {
      courseId: course?._id,
      lectureId,
      payload: {
        ...data,
        isMultipleAnswer: data?.correctOption?.length > 1,
        quizId,
        questionId,
      },
    };

    const response = await updateCourseQuizQuestion(values);
    const courseLecture = form.values.modules[moduleIdx].lectures[lectureIdx];
    const updatedLecture = {
      ...courseLecture,
      quiz: {
        ...courseLecture?.quiz,
        questions: [response?.question],
      },
    };

    form.setFieldValue(
      `modules.${moduleIdx}.lectures.${lectureIdx}`,
      updatedLecture
    );
    setQuizEditId("");
  };

  const handleCloneModule = async (courseModule) => {
    setEditModuleId(courseModule?.moduleId);
    await cloneModule({
      id: course?._id,
      payload: { moduleId: courseModule?._id },
    }).then((data) => {
      const newModule = {
        ...data?.clonedModule,
      };
      form.insertListItem("modules", newModule);
      setEditModuleId("");
    });
  };

  const renderVideoUpload = (
    courseLecture,
    courseModule,
    lectureIdx,
    moduleIdx
  ) => {
    return (
      <Stack spacing="xs" className="w-full">
        {courseLecture?.videoSrc && courseLecture?.videoSrc?.url ? (
          <Box className="w-full">
            <VideoTable
              videoSrc={courseLecture?.videoSrc}
              isLectureVideoDeletePending={isLectureVideoDeletePending}
              onVideoDelete={(videoId) => {
                deleteCourseLectureVideo(
                  videoId,
                  courseLecture?._id,
                  moduleIdx,
                  lectureIdx
                );
              }}
            />
          </Box>
        ) : (
          <Box className="w-full flex flex-col justify-between bg-[#1e1e1e] p-4 rounded-2xl border border-[#333] shadow-md">
            <FileInput
              placeholder="Click here to upload a video..."
              accept="video/*"
              styles={{
                input: {
                  background: "#2b2b2b",
                  color: "#fff",
                  borderRadius: 12,
                  fontSize: 15,
                  fontWeight: 500,
                  fontStyle: "italic",
                  border: "1px solid #444",
                  padding: "12px",
                },
                placeholder: { color: "#999" },
              }}
              value={selectedFile}
              onChange={handleFileChange}
              className="w-[100%]"
            />

            {/* Upload progress bar */}
            {isLectureUpdatePending && (uploadProgress > 0 || isProcessing) && (
              <Box mt={10} mb={10}>
                <Text size="sm" mb={5} c="#bbb">
                  {isProcessing
                    ? "Processing video..."
                    : `Uploading: ${uploadProgress}%`}
                </Text>
                <div className="bg-[#333] rounded-full h-2.5 w-full">
                  <div
                    className={`${
                      isProcessing ? "bg-amber-500" : "!bg-[var(--primaryBlue)]"
                    } h-2.5 rounded-full transition-all duration-300`}
                    style={{
                      width: isProcessing ? "100%" : `${uploadProgress}%`,
                      backgroundImage: isProcessing
                        ? "linear-gradient(45deg, rgba(0,0,0,0.2) 25%, transparent 25%, transparent 50%, rgba(0,0,0,0.2) 50%, rgba(0,0,0,0.2) 75%, transparent 75%, transparent)"
                        : "none",
                      backgroundSize: "1rem 1rem",
                      animation: isProcessing
                        ? "progress-bar-stripes 1s linear infinite"
                        : "none",
                    }}
                  ></div>
                </div>
                <style jsx>{`
                  @keyframes progress-bar-stripes {
                    from {
                      background-position: 1rem 0;
                    }
                    to {
                      background-position: 0 0;
                    }
                  }
                `}</style>
              </Box>
            )}

            <div className="space-x-2 flex justify-end w-full mt-4">
              <Button
                variant="outline"
                size="sm"
                className="border-[#555] text-gray-300 hover:bg-[#2f2f2f]"
                onClick={() => {
                  const updatedLecture = {
                    ...form.values.modules[moduleIdx].lectures[lectureIdx],
                    lectureType: courseLecture?.lectureContent
                      ? "textLecture"
                      : courseLecture?.document
                      ? "documentLecture" 
                      : courseLecture?.videoSrc
                      ? "videoLecture"
                      : "lecture",
                  };
                  form.setFieldValue(
                    `modules.${moduleIdx}.lectures.${lectureIdx}`,
                    updatedLecture
                  );
                }}
              >
                Cancel
              </Button>
              <Button
                onClick={() => handleUploadClick(courseLecture, courseModule?._id, lectureIdx, moduleIdx)}
                disabled={(!selectedFile && !selectedDocument) || isLectureUpdatePending}
                className="!bg-[var(--primaryBlue)] hover:bg-purple-950 text-white transition-all"
              >
                {isLectureUpdatePending ? (isProcessing ? "Processing..." : "Uploading...") : "Upload"}
              </Button>
            </div>
          </Box>
        )}
      </Stack>
    );
  };

  const renderDocumentUpload = (courseLecture, courseModule, lectureIdx, moduleIdx) => {
    return (
      <Stack spacing="xs" className="w-full">
        {courseLecture?.document && courseLecture?.document?.url ? (
          <Box className="w-full">
            <Box className="bg-[#1e1e1e] p-4 rounded-2xl border border-[#333] shadow-md">
              <Flex align="center" justify="space-between">
                <Group>
                  <Image src={IconDocument} h={24} />
                  <Text size="sm" c="#fff">{courseLecture?.document?.name}</Text>
                </Group>
                <Group spacing={8}>
                  <Button
                    variant="subtle"
                    className="text-[14px] font-medium text-white"
                    onClick={() => window.open(courseLecture?.document?.url, "_blank")}
                  >
                    View
                  </Button>
                  <ActionIcon
                    variant="transparent"
                    loading={isLectureDocumentDeletePending}
                    onClick={() => deleteCourseLectureDocument(courseLecture?.document?.key, courseLecture?._id, moduleIdx, lectureIdx)}
                  >
                    <Image src={IconDelete} />
                  </ActionIcon>
                </Group>
              </Flex>
            </Box>
          </Box>
        ) : (
          <Box className="w-full flex flex-col justify-between bg-[#1e1e1e] p-4 rounded-2xl border border-[#333] shadow-md">
            <FileInput
              placeholder="Click here to upload a document..."
              accept="application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
              styles={{
                input: {
                  background: "#2b2b2b",
                  color: "#fff",
                  borderRadius: 12,
                  fontSize: 15,
                  fontWeight: 500,
                  fontStyle: "italic",
                  border: "1px solid #444",
                  padding: "12px",
                },
                placeholder: { color: "#999" },
              }}
              value={selectedDocument}
              onChange={handleDocumentChange}
              className="w-[100%]"
            />
            {isLectureUpdatePending && (uploadProgress > 0 || isProcessing) && (
              <Box mt={10} mb={10}>
                <Text size="sm" mb={5} c="#bbb">
                  {isProcessing ? "Processing document..." : `Uploading: ${uploadProgress}%`}
                </Text>
                <div className="bg-[#333] rounded-full h-2.5 w-full">
                  <div
                    className={`${isProcessing ? "bg-amber-500" : "!bg-[var(--primaryBlue)]"} h-2.5 rounded-full transition-all duration-300`}
                    style={{
                      width: isProcessing ? "100%" : `${uploadProgress}%`,
                      backgroundImage: isProcessing
                        ? "linear-gradient(45deg, rgba(0,0,0,0.2) 25%, transparent 25%, transparent 50%, rgba(0,0,0,0.2) 50%, rgba(0,0,0,0.2) 75%, transparent 75%, transparent)"
                        : "none",
                      backgroundSize: "1rem 1rem",
                      animation: isProcessing ? "progress-bar-stripes 1s linear infinite" : "none",
                    }}
                  ></div>
                </div>
                <style jsx>{`
                  @keyframes progress-bar-stripes {
                    from { background-position: 1rem 0; }
                    to { background-position: 0 0; }
                  }
                `}</style>
              </Box>
            )}
            <div className="space-x-2 flex justify-end w-full mt-4">
              <Button
                variant="outline"
                size="sm"
                className="border-[#555] text-gray-300 hover:bg-[#2f2f2f]"
                onClick={() => {
                  const updatedLecture = {
                    ...form.values.modules[moduleIdx].lectures[lectureIdx],
                    lectureType: courseLecture?.lectureContent ? "textLecture" : courseLecture?.document ? "documentLecture" : courseLecture?.videoSrc ? "videoLecture" : "lecture",
                  };
                  form.setFieldValue(`modules.${moduleIdx}.lectures.${lectureIdx}`, updatedLecture);
                }}
              >
                Cancel
              </Button>
              <Button
                onClick={() => handleUploadClick(courseLecture, courseModule?._id, lectureIdx, moduleIdx)}
                disabled={(!selectedFile && !selectedDocument) || isLectureUpdatePending}
                className="!bg-[var(--primaryBlue)] hover:bg-purple-950 text-white transition-all"
              >
                {isLectureUpdatePending ? (isProcessing ? "Processing..." : "Uploading...") : "Upload"}
              </Button>
            </div>
          </Box>
        )}
      </Stack>
    );
  };

  const renderTextEditor = (
    courseLecture,
    courseModule,
    lectureIdx,
    moduleIdx
  ) => {
    return (
      <Box>
        {!courseLecture?.lectureContent ||
        lectureContentEditId === courseLecture?._id ? (
          <>
            <CustomRichTextEditor
              label="Text"
              minHeight="200px"
              maxHeight="800px"
              value={courseLecture?.lectureContent || ""}
              onChange={(value) => {
                setLectureContentEditId(courseLecture?._id);
                const updatedLecture = {
                  ...form.values.modules[moduleIdx].lectures[lectureIdx],
                  lectureContent: value,
                };
                form.setFieldValue(
                  `modules.${moduleIdx}.lectures.${lectureIdx}`,
                  updatedLecture
                );
              }}
            />
            <div className="space-x-2 flex justify-end w-full mt-4">
              <Button
                variant="outline"
                size="sm"
                className="p-[12px] h-[40px] rounded-[12px] text-[14px]"
                onClick={() => {
                  const updatedLecture = {
                    ...form.values.modules[moduleIdx].lectures[lectureIdx],
                    lectureType: courseLecture?.lectureContent
                      ? "textLecture"
                      : courseLecture?.document ?
                      "documentLecture" 
                      : courseLecture?.videoSrc 
                      ? "videoLecture"
                      : "lecture",
                  };
                  form.setFieldValue(
                    `modules.${moduleIdx}.lectures.${lectureIdx}`,
                    updatedLecture
                  );
                  setLectureContentEditId("");
                }}
              >
                Cancel
              </Button>
              <Button
                size="sm"
                onClick={() =>
                  updateCourseLecture(courseLecture, courseModule?._id, moduleIdx, lectureIdx
                )}
                disabled={isLectureUpdatePending}
                className="!bg-[var(--primaryBlue)] text-white p-[12px] h-[40px] rounded-[12px] text-[14px]"
              >
                Save
              </Button>
            </div>
          </>
        ) : (
          <Box className="bg-transparent p-4 rounded-[16px] shadow-sm border border-[#7E7E86]">
            <Box className="flex flex-col md:flex-row">
              <Image
                src={getRandomPlaceholderImage().image}
                w={90}
                h={70}
                alt="Quiz image"
                radius={8}
              />
              <Flex gap={10} direction={"column"} align={"flex-start"}>
                <Button
                  variant="transparent"
                  className="text-[14px] font-medium !text-white py-0 h-[unset]"
                  leftSection={<IconEdit size={22} color="#42728A"/>}
                  onClick={() => setLectureContentEditId(courseLecture?._id)}
                >
                  Edit Content
                </Button>
                <Button
                  variant="transparent"
                  className="text-[14px] font-medium !text-white py-0 h-[unset]"
                  leftSection={<Image src={IconVideoLecture} h={13} />}
                  onClick={() => {
                    const updatedLecture = {
                      ...form.values.modules[moduleIdx].lectures[lectureIdx],
                      lectureType: "videoLecture",
                    };
                    form.setFieldValue(
                      `modules.${moduleIdx}.lectures.${lectureIdx}`,
                      updatedLecture
                    );
                  }}
                >
                  Replace With Video
                </Button>
                <Button
                  variant="transparent"
                  className="text-[14px] font-medium !text-white py-0 h-[unset]"
                  leftSection={<Image src={IconDocument} h={13} />}
                  onClick={() => {
                    const updatedLecture = {
                      ...form.values.modules[moduleIdx].lectures[lectureIdx],
                      lectureType: "documentLecture",
                    };
                    form.setFieldValue(`modules.${moduleIdx}.lectures.${lectureIdx}`, updatedLecture);
                  }}
                >
                  Replace With Document
                </Button>
              </Flex>
            </Box>
          </Box>
        )}
      </Box>
    );
  };

  const renderQuizEditor = (
    courseLecture,
    courseModule,
    lectureIdx,
    moduleIdx
  ) => {
    console.log(courseLecture, "quiz");
    return (
      <Box>
        {!courseLecture?.quiz || quizEditId === courseLecture?._id ? (
          <>
            <Box>
              {quizType === "existing" && (
                <ExistingQuizzesTable
                  onQuizSelect={(quizId) => {
                    handleAddExistingQuiz(
                      lectureId,
                      quizId,
                      course?._id,
                      moduleIdx,
                      lectureIdx
                    );
                  }}
                />
              )}
              {quizType === "new" && (
                <>
                  {!courseLecture?.quiz?.questions?.length && (
                    <Group position="center" spacing="xl" className="mt-4 mb-4">
                      <Button
                        leftSection={<Image src={IconYesNo} />}
                        onClick={() =>
                          handleAddNewQuestion(
                            courseLecture?._id,
                            moduleIdx,
                            lectureIdx,
                            "yes/no"
                          )
                        }
                        variant="subtle"
                        className={`text-primary`}
                        c={"var(--primaryBlue)"}
                      >
                        Yes / No
                      </Button>
                      <Button
                        leftSection={<Image src={IconMCQs} />}
                        onClick={() =>
                          handleAddNewQuestion(
                            courseLecture?._id,
                            moduleIdx,
                            lectureIdx,
                            "mcqs"
                          )
                        }
                        variant="subtle"
                        className={`text-primary`}
                        c={"var(--primaryBlue)"}
                      >
                        Multiple Choice
                      </Button>
                    </Group>
                  )}
                  {courseLecture?.quiz?.questions?.map((question, idx) => (
                    <AddQuestion
                      key={idx}
                      question={question || {}}
                      onCancel={() => {
                        setQuizEditId("");
                      }}
                      onSave={(data, questionId) => {
                        if (questionId) {
                          handleUpdateQuestions(
                            data,
                            courseLecture?.quiz?._id,
                            questionId,
                            courseLecture?._id,
                            moduleIdx,
                            lectureIdx
                          );
                          return;
                        }
                        handleAddQuestions(
                          data,
                          courseLecture?._id,
                          moduleIdx,
                          lectureIdx
                        );
                      }}
                    />
                  ))}
                </>
              )}
            </Box>
          </>
        ) : (
          <Box className="bg-white p-4 rounded-[16px] shadow-sm border border-gray-200">
            <Flex align={"flex-end"}>
              <Image
                src={getRandomPlaceholderImage().image}
                w={90}
                h={70}
                alt="Quiz image"
                radius={8}
              />
              <Flex gap={10} direction={"column"} align={"flex-start"}>
                <Text ml={10} size="15px" fw={500}>
                  {courseLecture?.quiz?.name}
                </Text>
                <Button
                  variant="transparent"
                  className="text-[14px] font-medium !text-[#383838] py-0 h-[unset]"
                  leftSection={<Image src={IconEdit2} h={13} />}
                  onClick={() => setQuizEditId(courseLecture?._id)}
                >
                  Edit Content
                </Button>
              </Flex>
            </Flex>
          </Box>
        )}
      </Box>
    );
  };

  // useEffect(() => {
  //   // Set all modules and lectures as open initially
  //   if (form.values?.modules) {
  //     // setOpenModules(
  //     //   form.values.modules.map((module) => `section - ${module?.moduleId} `)
  //     // );
  //     // const lectureValues = form.values.modules.flatMap((module) =>
  //     //   module.lectures.map((lecture) => `item - ${lecture?.lectureId} `)
  //     // );
  //     // setOpenLectures(lectureValues);
  //   }
  // }, [form.values?.modules]);

  return (
    <div className="p-8 text-white">
          <DragDropContext onDragEnd={handleDragEnd}>
  <Droppable droppableId="modules" type="module">
    {(provided, snapshot) => (
      <div
        {...provided.droppableProps}
        ref={provided.innerRef}
        className={snapshot.isDraggingOver ? "is-dragging-over" : ""}
      >
        <Accordion
          variant="filled"
          className="space-y-4"
          chevron={<></>}
          multiple={true}
          value={openModules}
          onChange={setOpenModules}
        >
          {form.values?.modules?.map((courseModule, idx) => (
            <Draggable key={courseModule._id} draggableId={courseModule._id} index={idx} type="module">
              {(provided, snapshot) => (
                <div
                  ref={provided.innerRef}
                  {...provided.draggableProps}
                  className={`draggable-module ${snapshot.isDragging ? "is-dragging" : ""}`}
                >
                  <Accordion.Item
                    key={courseModule?.moduleId}
                    value={`section - ${courseModule?.moduleId}`}
                    className="border border-[#333] rounded-2xl bg-[#2a2a2a] shadow-md"
                  >
                    <Accordion.Control className="rounded-xl py-4 px-6 hover:bg-[#323232] transition-all">
  <div onClick={(e) => e.stopPropagation()}>
    <Group justify="space-between">
      <Group miw={"70%"} gap={10}>
        <Box
          className="cursor-move"
          {...provided.dragHandleProps}
          onMouseDown={(e) => {
            e.stopPropagation();
            e.preventDefault();
          }}
          onClick={(e) => e.stopPropagation()}
        >
          <IconGripVertical color="white" />
        </Box>
        {editModuleId === courseModule?.moduleId ? (
          <TextInput
            w={"90%"}
            styles={{
              input: {
                background: "#2b2b2b",
                color: "#fff",
                borderRadius: 12,
                fontSize: 15,
                fontWeight: 500,
                fontStyle: "italic",
                border: "1px solid #444",
                padding: "12px",
              },
              placeholder: { color: "#999" },
            }}
            onClick={(e) => e.stopPropagation()}
            {...form.getInputProps(`modules.${idx}.moduleTitle`)}
            autoFocus
          />
        ) : (
          <Text w={"90%"} className="font-semibold text-[17px] text-gray-100">
            {courseModule?.moduleTitle}
          </Text>
        )}
      </Group>
      <Group spacing={8}>
        {editModuleId === courseModule?.moduleId ? (
          <>
            <NumberInput
              label="Credit hours"
              placeholder="0"
              onClick={(e) => e.stopPropagation()}
              {...form.getInputProps(`modules.${idx}.creditHours`)}
              hideControls
              styles={{
                root: { display: "flex", alignItems: "center" },
                input: {
                  backgroundColor: "#1e1e1e",
                  color: "#fff",
                  border: "1px solid #444",
                  padding: "10px",
                  width: 75,
                  fontSize: 15,
                },
                label: {
                  color: "#bbb",
                  fontWeight: 500,
                  fontSize: "15px",
                },
              }}
            />
            <ActionIcon
              variant="transparent"
              loading={isModuleUpdatePending}
              onClick={(e) => {
                e.stopPropagation();
                updateCourseModule(courseModule);
              }}
            >
              <IconCheck
                size={22}
                className="text-green-400 cursor-pointer"
              />
            </ActionIcon>
          </>
        ) : (
          <>
            <Text className="text-gray-300 text-sm">
              Credit Hours:{" "}
              <strong className="text-gray-200">
                {form.values.modules?.[idx]?.creditHours || 0} hrs
              </strong>
            </Text>
            <Box
              className="cursor-pointer hover:opacity-80"
              onClick={(e) => {
                e.stopPropagation();
                setEditModuleId(courseModule?.moduleId);
              }}
            >
              <IconEdit stroke={2} color="white" />
            </Box>
          </>
        )}
        <ActionIcon
          variant="transparent"
          className="cursor-pointer hover:opacity-80"
          loading={
            editModuleId === courseModule?.moduleId &&
            isModuleClonePending
          }
          onClick={(e) => {
            e.stopPropagation();
            handleCloneModule(courseModule);
          }}
        >
          <IconCopy color="white" />
        </ActionIcon>
        <ActionIcon
          variant="transparent"
          className="cursor-pointer hover:opacity-80"
          loading={
            editModuleId === courseModule?.moduleId &&
            isModuleDeletePending
          }
          onClick={(e) => {
            e.stopPropagation();
            deleteCourseModule(courseModule, idx);
          }}
        >
          <Image src={IconDelete} />
        </ActionIcon>
      </Group>
    </Group>
  </div>
</Accordion.Control>
            <Accordion.Panel className="bg-transparent md:p-6 rounded-b-xl border-t border-[#333]">
              <Droppable droppableId={`lectures-${courseModule._id}`} type="lecture">
                {(provided, snapshot) => (
                  <div
                    {...provided.droppableProps}
                    ref={provided.innerRef}
                    className={snapshot.isDraggingOver ? "is-dragging-over" : ""}
                  >
                    <Accordion
                      chevron={<></>}
                      multiple={true}
                      value={openLectures}
                      onChange={setOpenLectures}
                    >
                      {courseModule?.lectures?.map((courseLecture, lectureIdx) => (
                        <Draggable
                          key={courseLecture._id}
                          draggableId={courseLecture._id}
                          index={lectureIdx}
                          type="lecture"
                        >
                          {(provided, snapshot) => (
                            <div
                              ref={provided.innerRef}
                              {...provided.draggableProps}
                              className={`draggable-lecture ${snapshot.isDragging ? "is-dragging" : ""}`}
                            >
                              <Accordion.Item
                                key={courseLecture.lectureId}
                                value={`item-${courseLecture.lectureId}`}
                                className="border border-[#333] rounded-[22px]"
                              >
                                <Accordion.Control
                                  className="py-2 px-4 rounded-[22px] transition-all"
                                >
                                  <Group justify="space-between">
                                    <Group gap={10}>
                                      <Box
                                        className="cursor-move"
                                        {...provided.dragHandleProps}
                                        onClick={(e) => e.stopPropagation()}
                                      >
                                        <IconGripVertical color="white" />
                                      </Box>
                                      {editLectureId === courseLecture?.lectureId ? (
                                        <TextInput
                                          w={"80%"}
                                          leftSection={<Image src={IconCircleCheck} />}
                                          styles={{
                                            input: {
                                              background: "#2b2b2b",
                                              color: "#fff",
                                              borderRadius: 12,
                                              fontSize: 15,
                                              fontWeight: 500,
                                              fontStyle: "italic",
                                              border: "1px solid #444",
                                              padding: "12px",
                                            },
                                            placeholder: { color: "#999" },
                                          }}
                                          onClick={(e) => e.stopPropagation()}
                                          {...form.getInputProps(`modules.${idx}.lectures.${lectureIdx}.title`)}
                                          autoFocus
                                        />
                                      ) : (
                                        <Flex align="center" gap={10} onClick={(e) => e.stopPropagation()}>
                                          <IconCircleCheckFilled size={18} color={openLectures.includes(`item-${courseLecture.lectureId}`) ? "#fff" : "#427A8A"} />
                                          <Text className="text-[17px] font-semibold text-gray-100">{courseLecture?.title}</Text>
                                        </Flex>
                                      )}
                                    </Group>
                                    <Group spacing={8}>
                                      {editLectureId === courseLecture?.lectureId ? (
                                        <ActionIcon
                                          variant="transparent"
                                          disabled={isLectureUpdatePending}
                                          onClick={(e) => {
                                            e.stopPropagation();
                                            updateCourseLecture(courseLecture, courseModule?._id, idx, lectureIdx);
                                          }}
                                        >
                                          <IconCheck size={22} className="text-green-400 cursor-pointer" />
                                        </ActionIcon>
                                      ) : (
                                        <Box
                                          className="cursor-pointer hover:opacity-80"
                                          onClick={(e) => {
                                            e.stopPropagation();
                                            setEditLectureId(courseLecture?.lectureId);
                                            setLectureTitle(courseLecture?.title);
                                          }}
                                        >
                                          <IconEdit stroke={2} color="white" />
                                        </Box>
                                      )}
                                      <ActionIcon
                                        variant="transparent"
                                        className="cursor-pointer hover:opacity-80"
                                        loading={isLectureDeletePending}
                                        onClick={(e) => {
                                          e.stopPropagation();
                                          deleteCourseLecture(courseLecture?._id, idx, lectureIdx);
                                        }}
                                      >
                                        <Image src={IconDelete} />
                                      </ActionIcon>
                                    </Group>
                                  </Group>
                                </Accordion.Control>
                                <Accordion.Panel className="!bg-transparent">
                                  {!courseLecture?.videoSrc &&
                                                  !courseLecture?.document &&
                        !courseLecture?.lectureContent &&
                        courseLecture?.lectureType === "lecture" && (
                          <>
                            <Button
                              variant="subtle"
                              className="text-primary text-[17px] font-medium"
                              leftSection={<Image src={IconVideoLecture} />}
                              onClick={() => {
                                const updatedLecture = {
                                  ...form.values.modules[idx].lectures[
                                    lectureIdx
                                  ],
                                  lectureType: "videoLecture",
                                };
                                form.setFieldValue(
                                  `modules.${idx}.lectures.${lectureIdx}`,
                                  updatedLecture
                                );
                              }}
                            >
                              Video Lecture
                            </Button>
                            <Button
                              variant="subtle"
                              className="text-primary text-[17px] font-medium"
                              leftSection={<Image src={IconDocument} />}
                              onClick={() => {
                                const updatedLecture = {
                                  ...form.values.modules[idx].lectures[lectureIdx],
                                  lectureType: "documentLecture",
                                };
                                form.setFieldValue(`modules.${idx}.lectures.${lectureIdx}`, updatedLecture);
                              }}
                            >
                              Document Lecture
                            </Button>
                            <Button
                              variant="subtle"
                              className="text-primary text-[17px] font-medium"
                              leftSection={<Image src={IconTextLecture} />}
                              onClick={() => {
                                const updatedLecture = {
                                  ...form.values.modules[idx].lectures[
                                    lectureIdx
                                  ],
                                  lectureType: "textLecture",
                                };
                                form.setFieldValue(
                                  `modules.${idx}.lectures.${lectureIdx}`,
                                  updatedLecture
                                );
                              }}
                            >
                              Text Lecture
                            </Button>
                          </>
                        )}
                      {courseLecture?.lectureType === "videoLecture" &&
                        renderVideoUpload(courseLecture, courseModule, lectureIdx, idx)}
                      {courseLecture?.lectureType === "documentLecture" &&
                        renderDocumentUpload(courseLecture, courseModule, lectureIdx, idx)}
                      {courseLecture?.lectureType === "textLecture" &&
                        renderTextEditor(courseLecture, courseModule, lectureIdx, idx)}
                      {courseLecture?.lectureType === "quiz" &&
                        renderQuizEditor(courseLecture, courseModule, lectureIdx, idx)}
                    </Accordion.Panel>
                  </Accordion.Item>
                </div>
              )}
            </Draggable>
          ))}
        </Accordion>
        {provided.placeholder}
      </div>
    )}
  </Droppable>
              {showAddCurriculumBtn === courseModule?.moduleId &&
                !showLectureEditContent.visible && (
                  <Group mt={10} spacing={20} className="mb-4">
                    <Button
                      variant="subtle"
                      className="border-[#555] text-gray-300 hover:bg-[#2f2f2f]"
                      leftSection={<IconPlus />}
                      onClick={() => addModuleLecture("Lecture", courseModule)}
                    >
                      Add Lecture
                    </Button>
                    <Button
                      variant="subtle"
                      className="border-[#555] text-gray-300 hover:bg-[#2f2f2f]"
                      leftSection={<IconPlus />}
                      onClick={() => addModuleLecture("Document", courseModule)}
                    >
                      Add Document Lecture
                    </Button>
                    <Button
                      variant="subtle"
                      className="border-[#555] text-gray-300 hover:bg-[#2f2f2f]"
                      leftSection={<IconPlus />}
                      onClick={() => addModuleLecture("Quiz", courseModule)}
                    >
                      Add Quiz
                    </Button>
                  </Group>
                )}
              {showLectureEditContent.sectionId === courseModule?.moduleId &&
                showLectureEditContent.visible && (
                  <div className="mb-4">
                    <TextInput
                      placeholder={`Enter ${lectureType} title...`}
                      value={lectureTitle}
                      styles={{
                        input: {
                          background: "#2b2b2b",
                          color: "#fff",
                          borderRadius: 12,
                          fontSize: 15,
                          fontWeight: 500,
                          fontStyle: "italic",
                          border: "1px solid #444",
                          padding: "12px",
                        },
                        placeholder: { color: "#999" },
                      }}
                      onChange={(e) => setLectureTitle(e.target.value)}
                      maxLength={100}
                    />
                    <Box className="w-full flex flex-row justify-end space-x-4 my-4">
                      <Button
                        variant="outline"
                        onClick={() => {
                          setShowLectureEditContent({});
                          setShowAddCurriculumBtn("");
                        }}
                        className="p-[12px] h-[40px] rounded-[12px] text-[14px]"
                      >
                        Cancel
                      </Button>
                      <Button
                        onClick={() => handleAddLecture(courseModule, idx)}
                        disabled={!lectureTitle.trim() || isLecturePending}
                        className="!bg-[var(--primaryBlue)] text-white p-[12px] h-[40px] rounded-[12px] text-[14px]"
                      >
                        Add {lectureType}
                      </Button>
                    </Box>
                  </div>
                )}
              {showAddCurriculumBtn !== courseModule?.moduleId &&
                !showLectureEditContent.visible && (
                  <Button
                    variant="outline"
                    leftSection={<IconPlus />}
                    mt={20}
                    onClick={() =>
                      setShowAddCurriculumBtn(courseModule?.moduleId)
                    }
                    className="text-primary p-[12px] h-[40px] rounded-[12px] text-[14px]"
                  >
                    Add Curriculum
                  </Button>
                )}
            </Accordion.Panel>
          </Accordion.Item>
        </div>
      )}
    </Draggable>
    ))}
                  </Accordion>
                  {provided.placeholder}
                </div>
              )}
            </Droppable>
          </DragDropContext>
          <Button
            variant="outline"
            leftSection={<IconPlus size={16} />}
            disabled={isModulePending}
            onClick={addCourseModule}
            className="mt-6 p-[12px] h-[40px] rounded-[12px] text-[14px] text-white border-[#555] hover:bg-[#2f2f2f]"
          >
            Add New Section
          </Button>

        </div>
  );
};

export default DynamicAccordion;
