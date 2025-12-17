import { Accordion, ActionIcon, Box, Button, Flex, Loader, Text } from "@mantine/core";
import { useMediaQuery } from "@mantine/hooks";
import {
  IconArrowNarrowLeft,
  IconBrandYoutubeFilled,
  IconCircleCheck,
  IconClipboardText,
} from "@tabler/icons-react";
import { useMutation } from "@tanstack/react-query";
import { useEffect, useState } from "react";
import { api } from "../../config/api";
import { API_URL } from "../../config";
import { useNavigate } from "react-router-dom";

const CourseContentList = ({
  course,
  setLecture,
  lecture,
  setCourse,
  purchaseId,
  progress,
}) => {
  const isMobile = useMediaQuery("(min-width: 350px)");
  const [selectedLecture, setSelectedLecture] = useState(null);
  const [activeLectureId, setActiveLectureId] = useState(null);
  const [activeModule, setActiveModule] = useState(null);

  const navigate = useNavigate();

  useEffect(() => {
    if (course?.modules?.length > 0 && !selectedLecture) {
      const firstModule = course.modules[0];
      setActiveModule(firstModule.moduleTitle);

      if (firstModule?.lectures?.length > 0) {
        const firstLecture = firstModule.lectures[0];
        setActiveLectureId(firstLecture._id);
        setSelectedLecture(firstLecture);
        handleLectureClick(firstLecture);
        
    }
  }
}, [course, selectedLecture]);

  const updateCourseState = (progress, completedAt, updatedLecture) => {
    setCourse((prevCourse) => {
      const updatedModules = prevCourse.modules.map((module) => ({
        ...module,
        lectures: module.lectures.map((lec) =>
          lec._id === updatedLecture._id
            ? { ...lec, progress, completedAt }
            : lec
        ),
      }));
      const newLecture = updatedModules
        .flatMap((m) => m.lectures)
        .find((lec) => lec._id === updatedLecture._id);
      setLecture(newLecture);
      return { ...prev, modules: updatedModules };
    });
  };

  const { mutate: submitRequest, isLoading: isSubmitting } = useMutation(
    async ({ moduleId, lectureId, clickedLecture }) => {
      const res = await api.post(
        `${API_URL}/purchase/addCourseModuleAndLectures/${purchaseId}`,
        { moduleId, lectureId }
      );
      return { ...res.data, clickedLecture };
    },
    {
      onSuccess: ({ result, clickedLecture }) => {
        const match = result.lectures.find(
          (item) => item.lecture === clickedLecture._id
        );
        if (match) {
          updateCourseState(match.progress, match.completedAt, clickedLecture);
        } else {
          console.warn("No matching lecture found:", clickedLecture._id);
        }
      },
      onError: (error) => {
        console.error("Lecture submission error:", error);
      },
    }
  );

  const { mutate: getCertificate, isLoading: loadingCertificate } = useMutation(
    async (body) => {
      const res = await api.post(`${API_URL}/certificate/`, body);
      return res.data;
    },
    {
      onSuccess: (res) => {
        navigate(`/certificate/${res.data._id}`);
      },
      onError: (error) => {
        console.error("Certificate generation failed:", error);
      },
    }
  );

  const navigateToCoursesPage = () => {
    navigate(-1)
  };

  const handleLectureClick = (lecture) => {
  setActiveLectureId(lecture._id);
  setSelectedLecture(lecture);
  setLecture(lecture); // ✅ always update parent state

  const module = course.modules.find((mod) =>
    mod.lectures.some((lec) => lec._id === lecture._id)
  );
  if (module) {
    setActiveModule(module.moduleTitle);
  }

    if (lecture?.completedAt === undefined) {
      const body = {
        moduleId: lecture?.module,
        lectureId: lecture._id,
        clickedLecture: lecture,
      };
    }
  };

  const handleCertificate = () => {
    getCertificate({ courseId: course._id });
  };

  const getCourseSummary = () => {
    if (!course) return "";

    const parts = [];

    if (Array.isArray(course.modules) && course.modules.length > 0) {
      parts.push(`${course.modules.length} sections`);
    }

    const { lectureTypeCounts } = course || {};
    if (lectureTypeCounts) {
      if (lectureTypeCounts.quiz > 0) {
        parts.push(`${lectureTypeCounts.quiz} quizzes`);
      }
      if (lectureTypeCounts.textLecture > 0) {
        parts.push(`${lectureTypeCounts.textLecture} text lessons`);
      }
      if (lectureTypeCounts.videoLecture > 0) {
        parts.push(`${lectureTypeCounts.videoLecture} videos`);
      }
    }

    return parts.join(" • ");
  };

  return (
    <Box mt={40} className="p-2 rounded-2xl bg-[var(--bgGrey)] border border-[#4b4b4b]">

      <Text size="18px" fw={600} className="text-white mt-2">
        Course content
      </Text>

      <Text lh="24px" mt={2} size="14px" className="text-gray-300 dark:text-textColor-dark">
        {getCourseSummary()}
      </Text>

      <Accordion
        mt={15}
        chevronPosition="left"
        value={activeModule}
        onChange={setActiveModule}
      >
        {course?.modules?.map((courseModule) => (
          <Accordion.Item
            key={courseModule._id}
            value={courseModule.moduleTitle}
            className="rounded-2xl mb-3"
          >
            <Accordion.Control className="bg-opacity-45 rounded-2xl">
              <Flex
                direction={isMobile ? "row" : "column"}
                align={isMobile ? "center" : "flex-start"}
                gap={10}
                justify="space-between"
              >
                <Text
                  size="14px"
                  fw={500}
                  className="text-white"
                >
                  {courseModule.moduleTitle}
                </Text>
                <Text size="14px" className="text-gray-300">
                  {courseModule.lectures?.length} lectures
                </Text>
              </Flex>
            </Accordion.Control>

            <Accordion.Panel className="bg-opacity-45 rounded-2xl">
              {courseModule.lectures?.map((lec) => {
                const isActive = activeLectureId === lec._id;

                return (
                  <Box
                    key={lec._id}
                    onClick={() => handleLectureClick(lec)}
                    className={`flex justify-between items-center py-3 px-2 cursor-pointer transition-all duration-200 rounded-md mt-3
                      ${
                        isActive
                          ? "!bg-[var(--primaryBlue)] text-white"
                          : "text-white hover:!bg-[var(--primaryBlue)]"
                      }`}
                  >
                    <Flex align="center" gap={10}>
                      {lec.progress === 100 && (
                        <IconCircleCheck className="text-green-500" />
                      )}
                      {lec.lectureType === "textLecture" ||
                      lec.lectureType !== "videoLecture" ? (
                        <IconClipboardText size={17} className="dark:text-white" />
                      ) : (
                        <IconBrandYoutubeFilled size={17} className="dark:text-white" />
                      )}
                      <Text size="14px" className="dark:text-textColor-dark">
                        {lec.title}
                      </Text>
                    </Flex>
                  </Box>
                );
              })}
            </Accordion.Panel>
          </Accordion.Item>
        ))}
      </Accordion>

      {progress === 100 && (
        <Button
          className="w-full mt-4 dark:!bg-[var(--primaryBlue)]-dark dark:text-white"
          onClick={handleCertificate}
          disabled={loadingCertificate}
        >
          {loadingCertificate ? <Loader size="xs" /> : "Get Certificate"}
        </Button>
      )}
    </Box>
  );
};

export default CourseContentList;
