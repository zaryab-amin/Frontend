import { useEffect, useState } from "react";
import { Modal, Tabs, Button, Group, Box, Text, Image } from "@mantine/core";
import { IconCheck } from "@tabler/icons-react";
import { useForm, zodResolver } from "@mantine/form";
import ImageUploadComponent from "./components/ImageUpload";
import styles from "./style.module.css";
import { CustomTextInput } from "./components/CustomInput";
import { CustomSelect } from "./components/CustomSelect";
import CustomRichTextEditor from "../../../../../components/CustomRichTextEditor";
import { additionalCourseSchema, basicCourseSchema } from "./course.schema";
import { CourseCategories } from "../../../../../utils/constants";
import { useMutation } from "@tanstack/react-query";
import {
  showErrorNotification,
  showSuccessNotification,
} from "../../../../../components/CustomToast";
import { api } from "../../../../../config/api";
import { API_URL } from "../../../../../config";
import {
  joinHtmlForDescription,
  splitHtmlForDescription,
} from "../../../../../utils";
import { useNavigate } from "react-router-dom";
import IconDifficultyBeginner from "../../../../../assets/CourseIcons/DifficultyBeginner.png";
import IconDifficultyIntermediate from "../../../../../assets/CourseIcons/DifficultyIntermediate.png";
import IconDifficultyAdvanced from "../../../../../assets/CourseIcons/DifficultyAdvanced.png";
import IconDocument from "../../../../../assets/assets/IconDocument.svg";
import IconSetting from "../../../../../assets/assets/IconSetting.svg";

function CreateCourseModal({ opened, onClose, courseData = null }) {
  const [activeTab, setActiveTab] = useState("initialDetails");
  const [courseImage, setCourseImage] = useState();
  const [showRestoreModal, setShowRestoreModal] = useState(false);
  const [draftData, setDraftData] = useState(null);
  const navigate = useNavigate();

  const iconProps = {
    stroke: 1.5,
    color: "white",
    opacity: 0.6,
    size: 18,
  };

  const difficultyIconMapping = {
    beginner: <Image src={IconDifficultyBeginner} style={{ filter: "brightness(1.5)" }} />,
    intermediate: <Image src={IconDifficultyIntermediate} style={{ filter: "brightness(1.5)" }} />,
    advanced: <Image src={IconDifficultyAdvanced} style={{ filter: "brightness(1.5)" }} />,
  };

  const renderSelectOption = ({ option, checked }) => (
    <Group flex="1" gap="xs">
      {difficultyIconMapping[option.value]}
      {option.label}
      {checked && (
        <IconCheck style={{ marginInlineStart: "auto" }} {...iconProps} />
      )}
    </Group>
  );

  const form = useForm({
    initialValues: {
      courseImage: courseData?.courseImage || "",
      courseName: "",
      courseCategory: "",
      difficultyLevel: "",
      description: "",
      courseSkills: "",
      courseRequirements: "",
      certificateDescription: "",
      coursePrice: 0,
      courseType: "free",
    },
    validate: (values) => {
      if (activeTab === "initialDetails") {
        return zodResolver(basicCourseSchema())(values);
      }
      return zodResolver(additionalCourseSchema(values))(values);
    },
  });

  useEffect(() => {
    if (opened) {
      if (courseData) {
        const initialValues = {
          courseImage: courseData?.courseImage || "",
          courseName: courseData?.courseName,
          courseCategory: courseData?.courseCategory,
          difficultyLevel: courseData?.difficultyLevel,
          description: courseData?.description,
          courseSkills: joinHtmlForDescription(courseData?.courseSkills),
          courseRequirements: courseData?.courseRequirements?.join(""),
          certificateDescription: courseData?.certificateDescription,
          coursePrice: courseData?.coursePrice,
          courseType: "free",
        };
        form.setValues(initialValues);
      } else {
        const draft = localStorage.getItem("courseDraft");
        try {
          const parsedDraft = JSON.parse(draft);
          const isDraftMeaningful = Object.entries(parsedDraft).some(
            ([key, val]) => {
              if (
                [
                  "courseName",
                  "description",
                  "courseSkills",
                  "courseRequirements",
                  "certificateDescription",
                ].includes(key)
              ) {
                return typeof val === "string" && val.trim() !== "";
              }
              if (key === "coursePrice") {
                return typeof val === "number" && val > 0;
              }
              return false;
            }
          );
          if (isDraftMeaningful) {
            setDraftData({ ...parsedDraft, courseType: "free" });
            setShowRestoreModal(true);
          } else {
            localStorage.removeItem("courseDraft");
          }
        } catch (e) {
          localStorage.removeItem("courseDraft");
        }
      }
    }
    if (!opened) {
      form.reset();
    }
  }, [opened, courseData]);
  useEffect(() => {
    const interval = setInterval(() => {
      const formValues = { ...form.values, courseType: "free" };
      localStorage.setItem("courseDraft", JSON.stringify(formValues));
    }, 10000);
    return () => clearInterval(interval);
  }, [form.values]);

  const { mutateAsync: createCourse, isLoading: isCourseCreationInProgress } =
    useMutation({
      mutationKey: ["createCourse", courseImage],
      mutationFn: async (values) => {
        const formData = new FormData();
        formData.append("payload", JSON.stringify({ ...values, courseType: "free" }));
        if (courseImage) {
          formData.append("file", courseImage);
        }
        const res = await api.post(`${API_URL}/course/create`, formData, {
          headers: { "Content-Type": "multipart/form-data" },
        });
        return res.data;
      },
      onSuccess: () => {
        showSuccessNotification("Course created successfully");
      },
      onError: () => {
        showErrorNotification("Failed to create course");
      },
    });

  const { mutateAsync: editCourse, isLoading: isCourseUpdateInProgress } =
    useMutation({
      mutationKey: ["editCourse", courseImage, courseData],
      mutationFn: async (values) => {
        const formData = new FormData();
        formData.append("payload", JSON.stringify({ ...values, courseType: "free" }));
        if (courseImage) {
          formData.append("file", courseImage);
        }
        const res = await api.put(
          `${API_URL}/course/updateCourseForAdmin/${courseData?._id}`,
          formData,
          { headers: { "Content-Type": "multipart/form-data" } }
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
    const isSkillsEmpty = !values.courseSkills.replace(/<[^>]*>/g, "").trim();
    const isRequirementsEmpty = !values.courseRequirements
      .replace(/<[^>]*>/g, "")
      .trim();
    const isCertDescEmpty = !values.certificateDescription
      .replace(/<[^>]*>/g, "")
      .trim();

    if (isSkillsEmpty) {
      form.setFieldError("courseSkills", "Course skills are required");
      return;
    }
    if (isRequirementsEmpty) {
      form.setFieldError(
        "courseRequirements",
        "Course requirements are required"
      );
      return;
    }
    if (isCertDescEmpty) {
      form.setFieldError(
        "certificateDescription",
        "Certificate description is required"
      );
      return;
    }
    if (form.validate().hasErrors) {
      return;
    }

    const payload = {
      ...values,
      courseSkills: splitHtmlForDescription(values.courseSkills),
      courseRequirements: [values?.courseRequirements],
      courseType: "free",
    };

    if (courseData) {
      await editCourse(payload);
    } else {
      const data = await createCourse(payload);
      navigate(`/course/${data?.course?._id}/edit`);
    }
    handleClose();
  };

  const handleClose = () => {
    localStorage.removeItem("courseDraft");
    setActiveTab("initialDetails");
    form.reset();
    onClose();
  };

  const handleChangeTab = (tab) => {
    if (tab === "initialDetails") {
      setActiveTab(tab);
      return;
    }
    if (form.validate().hasErrors) {
      return;
    }
    setActiveTab(tab);
  };

  const handleNext = () => {
    if (form.validate().hasErrors) {
      return;
    }
    setActiveTab("additionalDetails");
  };

  return (
    <>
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
        <div className="flex justify-between items-start mb-4 p-4">
          <div>
            <h2 className="text-2xl font-semibold text-white">
              {courseData ? "Update Course" : "Create Course"}
            </h2>
            <p className="text-sm text-gray-300">
              Please add a thumbnail, course name, and description below.
            </p>
          </div>
          <button
            onClick={onClose}
            className="text-gray-300 hover:text-white p-2 rounded-full hover:bg-[#3a3a3a]"
          >
            ✕
          </button>
        </div>

        <Tabs
          value={activeTab}
          onChange={handleChangeTab}
          keepMounted={true}
          styles={{
            tabsList: {
              borderBottom: "2px solid #427A8A",
              justifyContent: "flex-start",
            },
            tab: {
              position: "relative",
              padding: "8px 16px",
              fontSize: "1rem",
              color: "#d1d5db",
              backgroundColor: "transparent",
              "&:hover": {
                color: "#ffffff",
                backgroundColor: "#3a3a3a",
                borderRadius: 8,
              },
              "&[data-active]": {
                color: "#ffffff",
                fontWeight: "bold",
                backgroundColor: "#3a3a3a",
                borderRadius: 8,
              },
            },
            indicator: {
              height: "2px",
              backgroundColor: "#427A8A",
              transition: "width 0.3s ease, transform 0.3s ease",
            },
          }}
        >
          <Tabs.List className="space-x-2">
            <Tabs.Tab value="initialDetails">
              <Box
                className={`flex items-center space-x-2 transition-all duration-300 ease-in-out ${
                  activeTab === "initialDetails"
                    ? "border-[1px] border-[#427A8A66] bg-[#3a3a3a] py-2 px-4 rounded-xl"
                    : "border-0 py-2 px-4"
                }`}
              >
                <Image src={IconDocument} style={{ filter: "brightness(2)" }} />
                <Text className="text-lg text-white">Initial Details</Text>
              </Box>
            </Tabs.Tab>
            <Tabs.Tab value="additionalDetails">
              <Box
                className={`flex items-center space-x-2 transition-all duration-300 ease-in-out ${
                  activeTab === "additionalDetails"
                    ? "border-[1px] border-[#427A8A66] bg-[#3a3a3a] py-2 px-4 rounded-xl"
                    : "border-0 py-2 px-4"
                }`}
              >
                <Image src={IconSetting} style={{ filter: "brightness(2)" }} />
                <Text className="text-lg text-white">Additional Details</Text>
              </Box>
            </Tabs.Tab>
          </Tabs.List>

          <Tabs.Panel
            value="initialDetails"
            className={styles["fade-tab"]}
            data-active={activeTab === "initialDetails"}
          >
            <Group className="mb-6" align="center">
              <ImageUploadComponent
                initialImage={courseData?.courseImage || ""}
                onFileSelect={(file) => setCourseImage(file)}
                darkMode={true}
              />
            </Group>

            <CustomTextInput
              label="Course Title"
              placeholder="Your course title..."
              {...form.getInputProps("courseName")}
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

            <Group grow className="mb-4">
              <CustomSelect
                label="Course Category"
                placeholder="Select category..."
                data={CourseCategories}
                {...form.getInputProps("courseCategory")}
              />

              <CustomSelect
                label="Skill Level"
                placeholder="Select course skill"
                data={[
                  { value: "beginner", label: "Beginner" },
                  { value: "intermediate", label: "Intermediate" },
                  { value: "advanced", label: "Advanced" },
                ]}
                {...form.getInputProps("difficultyLevel")}
                renderOption={renderSelectOption}
                leftSection={difficultyIconMapping[form?.values?.difficultyLevel]}
              />
            </Group>

            <CustomRichTextEditor
              label="Course Description"
              value={form.values.description}
              onChange={(value) => {
                const hasContent =
                  value.replace(/<[^>]*>/g, "").trim().length > 0;
                form.setFieldValue("description", hasContent ? value : "");
              }}
              error={form.errors.description}
              darkMode={true}
            />
          </Tabs.Panel>

          <Tabs.Panel
            value="additionalDetails"
            className={styles["fade-tab"]}
            data-active={activeTab === "additionalDetails"}
          >
            <CustomRichTextEditor
              label="Learning Points"
              value={form.values.courseSkills}
              onChange={(value) => {
                const hasContent =
                  value.replace(/<[^>]*>/g, "").trim().length > 0;
                form.setFieldValue("courseSkills", hasContent ? value : "");
              }}
              error={form.errors.courseSkills}
              darkMode={true}
            />

            <CustomRichTextEditor
              label="Requirements"
              value={form.values.courseRequirements}
              onChange={(value) => {
                const hasContent =
                  value.replace(/<[^>]*>/g, "").trim().length > 0;
                form.setFieldValue(
                  "courseRequirements",
                  hasContent ? value : ""
                );
              }}
              error={form.errors.courseRequirements}
              darkMode={true}
            />
            <CustomRichTextEditor
              label="Certificate Description"
              value={form.values.certificateDescription}
              onChange={(value) => {
                const hasContent =
                  value.replace(/<[^>]*>/g, "").trim().length > 0;
                form.setFieldValue(
                  "certificateDescription",
                  hasContent ? value : ""
                );
              }}
              error={form.errors.certificateDescription}
              darkMode={true}
            />
          </Tabs.Panel>
        </Tabs>

        <div className="flex justify-between mt-6 p-4">
          <Button
            variant="outline"
            className="mr-2"
            onClick={handleClose}
            style={{
              borderColor: "#4b4b4b",
              color: "white",
              backgroundColor: "#3a3a3a",
              borderRadius: 8,
            }}
            _hover={{ backgroundColor: "#444444" }}
          >
            Cancel
          </Button>
          <Button
            type="submit"
            _active={{ transform: "translateY(0)", boxShadow: "0 2px 4px rgba(0, 0, 0, 0.2)" }}
            loading={isCourseCreationInProgress || isCourseUpdateInProgress}
            onClick={
              activeTab === "initialDetails"
                ? handleNext
                : form.onSubmit(handleSubmit)
            }
          >
            {activeTab === "initialDetails"
              ? "Next Step"
              : `${courseData ? "Update Course" : "Create Course"}`}
          </Button>
        </div>
      </Modal>

      <Modal
        opened={showRestoreModal}
        onClose={() => {
          setShowRestoreModal(false);
          localStorage.removeItem("courseDraft");
        }}
        title="Restore Draft?"
        withCloseButton
        classNames={{
          modal: "bg-[var(--bgGrey)]",
          header: { backgroundColor: "#1A1A1B", color: "white" },
          body: { backgroundColor: "#1A1A1B", color: "white" },
        }}
      >
        <Text mb="md" color="white">
          We found an unsaved course draft. Do you want to restore it?
        </Text>
        <Group position="right">
          <Button
            variant="outline"
            onClick={() => {
              localStorage.removeItem("courseDraft");
              setShowRestoreModal(false);
            }}
            style={{
              borderColor: "#4b4b4b",
              color: "white",
              backgroundColor: "#3a3a3a",
              borderRadius: 8,
            }}
            _hover={{ backgroundColor: "#444444" }}
          >
            No
          </Button>
          <Button
            onClick={() => {
              form.setValues(draftData);
              setShowRestoreModal(false);
            }}
            style={{
              backgroundColor: "#427A8A",
              color: "white",
              borderRadius: 8,
              padding: "8px 16px",
              boxShadow: "0 2px 4px rgba(0, 0, 0, 0.2)",
              transition: "all 0.3s ease",
            }}
            _hover={{
              backgroundColor: "#7b4db4",
              transform: "translateY(-1px)",
              boxShadow: "0 4px 8px rgba(0, 0, 0, 0.3)",
            }}
            _active={{ transform: "translateY(0)", boxShadow: "0 2px 4px rgba(0, 0, 0, 0.2)" }}
          >
            Yes, Restore
          </Button>
        </Group>
      </Modal>
    </>
  );
}

export default CreateCourseModal;