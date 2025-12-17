import { ActionIcon, Box, Center, Loader, Button, Text, Group, Title, Select, TextInput } from "@mantine/core";
import { useQuery } from "@tanstack/react-query";
import { useSearchParams, useParams, useNavigate } from "react-router-dom";
import CourseContentList from "../../../components/Courses/CourseContentList";
import CustomVideoPlayer from "../../../components/Courses/CustomVideoPlayer";
import CourseViewHeader from "../../../components/Courses/CourseViewHeader";
import CourseDetails from "../../../components/Courses/CourseDetail";
import SafeRichTextDisplay from "../../../components/Courses/SafeRichTextDisplay";
import { api } from "../../../config/api";
import { API_URL } from "../../../config";
import { useEffect, useState } from "react";
import ExamStartPage from "./CourseExamPage";
import { IconArrowNarrowLeft, IconDownload, IconSearch } from "@tabler/icons-react";
import PDFViewerWithProgress from "../../Admin/Courses/components/createCourseModal/components/PDFViewerWithProgress";



function CourseView() {
  const [course, setCourse] = useState(null);
  const [lecture, setLecture] = useState(null);
  const [purchaseId, setPurchaseId] = useState(null);
  const [progress, setProgress] = useState(0);

  const { courseId } = useParams();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const status = searchParams.get("status");
  const [filterType, setFilterType] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");

  const calculateCourseProgress = (courseData) => {
    if (!courseData || !courseData.modules) return { progressPercentage: 0 };

    let totalLectures = 0;
    let completedLectures = 0;

    courseData.modules.forEach((module) => {
      if (module?.lectures) {
        module.lectures.forEach((lecture) => {
          totalLectures++;
          if (lecture?.progress === 100) completedLectures++;
        });
      }
    });

    const progressPercentage =
      totalLectures === 0
        ? 0
        : Math.round((completedLectures / totalLectures) * 100);

    return { totalLectures, completedLectures, progressPercentage };
  };

  const navigateToCoursesPage = () => {
    navigate(-1)
  };

  useEffect(() => {
    if (courseId) {
      api.put(`${API_URL}/purchase/${courseId}/updateLastOpenedAt`);
    }
  }, [courseId]);

  const fetchCourseData = async () => {
    const url =
      status === "purchased"
        ? `${API_URL}/purchase/${courseId}`
        : `${API_URL}/course/${courseId}`;

    const res = await api.get(url);

    if (status === "purchased") {
      setPurchaseId(res?.data?.data?._id);
      return res?.data?.data?.course;
    }
    return res?.data?.data;
  };

  const { isLoading, isError } = useQuery({
    queryKey: ["course", courseId, status],
    queryFn: fetchCourseData,
    enabled: !!courseId,
    refetchOnWindowFocus: false,
    onSuccess: (fetchedData) => {
      setCourse(fetchedData);
      const courseProgress = calculateCourseProgress(fetchedData);
      setProgress(courseProgress.progressPercentage);
    },
  });

  //   const filteredDemos = demos.filter((demo) => {
  //   const matchesSearch =
  //     demo.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
  //     (demo.description?.toLowerCase().includes(searchTerm.toLowerCase()));

  //   const matchesType =
  //     filterType === "all" ||
  //     (filterType === "video" && demo.videoSrc) ||
  //     (filterType === "document" && demo.document);

  //   return matchesSearch && matchesType;
  // });

  useEffect(() => {
    console.log("Selected lecture:", lecture);
  }, [lecture]);

  if (isLoading) {
    return (
      <Center className="h-screen dark:bg-card-dark">
        <Loader color="purple" />
      </Center>
    );
  }

  if (isError) {
    return (
      <Center className="h-screen dark:bg-card-dark">
        <p className="text-primaryText dark:text-primaryText-dark">
          Failed to load the course. Please try again later.
        </p>
      </Center>
    );
  }

  const learnItems = [
    "Critical Thinking",
    "User Experience Research",
    "History of Digital Product Design",
    "How Human Perception Works",
    "Usability Testing",
  ];


  return (
    <Box className="w-full p-0 xl:p-8 dark:bg-card-dark">
              
      
      <div className="flex flex-col xl:flex-row-reverse xl:space-x-8 w-full">
        <Box className="flex flex-col justify-start w-full xl:w-3/4 mt-[2.9%]">
          {lecture?.lectureType === "videoLecture" ? (
            <CustomVideoPlayer
              height="550px"
              video={lecture?.videoSrc}
              lecture={lecture}
              purchaseId={purchaseId}
              setCourse={setCourse}
            />
          ) : lecture?.lectureType === "quiz" && lecture?.quiz !== null ? (
            <Box className="bg-[var(--bgGrey)] border border-[#4b4b4b] rounded-2xl p-4">
              <ExamStartPage
                quiz={lecture?.quiz}
                purchaseId={purchaseId}
                quizId={lecture?.quiz?._id}
                courseId={courseId}
                lectureId={lecture._id}
              />
            </Box>
          ) : lecture?.lectureType === "documentLecture" && lecture?.document?.url ? (
            <Box className="bg-[var(--bgGrey)] border border-[#4b4b4b] rounded-2xl p-4">
              {lecture.document.type === "application/pdf" ? (
                <PDFViewerWithProgress
                  url={lecture.document.url}
                  lectureId={lecture._id}
                  purchaseId={purchaseId}
                />

              ) : (
                <Box>
                  <Text size="lg" fw={500} c="white" mb={10}>
                    {lecture.document.name}
                  </Text>
                  <Button
                    leftSection={<IconDownload />}
                    variant="filled"
                    className="!bg-[var(--primaryBlue)]"
                    onClick={() => window.open(lecture.document.url, "_blank")}
                  >
                    Download Document
                  </Button>
                </Box>
              )}
            </Box>
          ) : lecture ? (
            <SafeRichTextDisplay
              lecture={lecture}
              purchaseId={purchaseId}
              course={course}
              setCourse={setCourse}
            />
          ) : (
            <Box className="bg-[var(--bgGrey)] border border-[#4b4b4b] rounded-2xl p-4">
              <Text size="lg" fw={500} c="dimmed">
                Select a lecture to view its content
              </Text>
            </Box>
          )}
          <CourseViewHeader course={course} />
          <CourseDetails
            learnItems={
              course?.courseSkills?.length > 0
                ? course.courseSkills
                : learnItems
            }
            description={course?.description}
          />
        </Box>

        <Box className="w-[90%] xl:w-1/3 h-[80vh] overflow-y-auto pr-10 dark:bg-card-dark">
          <ActionIcon
                onClick={navigateToCoursesPage}
                variant="transparent"
              >
                <IconArrowNarrowLeft className="w-10 lg:w-32 h-10 lg:h-32" />
              </ActionIcon>
          <CourseContentList
            course={course}
            setLecture={setLecture}
            purchaseId={purchaseId}
            lecture={lecture}
            setCourse={setCourse}
            progress={progress}
          />
        </Box>
      </div>
    </Box>
  );
}

export default CourseView;
