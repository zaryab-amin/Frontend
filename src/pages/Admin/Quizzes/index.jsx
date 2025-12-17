import {
  Box,
  Button,
  Center,
  Flex,
  Group,
  Loader,
  Pagination,
  Select,
  Text,
} from "@mantine/core";
import {
  IconChevronDown,
  IconChevronLeft,
  IconChevronRight,
  IconChevronsLeft,
  IconChevronsRight,
  IconPlus,
} from "@tabler/icons-react";
import { useState } from "react";
import styles from "./style.module.css";
import QuizCards from "./components/QuizCard";
import { useDisclosure } from "@mantine/hooks";
import CreateQuiz from "./components/CreateQuizModal";
import { useQuery } from "@tanstack/react-query";
import { api } from "../../../config/api";
import { API_URL } from "../../../config";

const AdminQuizPage = () => {
  const [quizType, setQuizType] = useState("published");
  const quizTypeMapping = {
    published: "Published Quizzes",
    draft: "Draft Quizzes",
  };

  const {
    data: quizzesData = [],
    isFetching: isQuizzesFetching,
    refetch,
  } = useQuery({
    queryKey: [quizType],
    queryFn: async () => {
      try {
        const response = await api.get(`${API_URL}/quiz/quiz_by_user/`);
        const data = response?.data?.data || [];

        // Filter quizzes based on isPublished status
        return data
          .filter((quiz) =>
            quizType === "published" ? quiz.isPublished : !quiz.isPublished
          )
          .map((quiz) => {
            return {
              id: quiz._id,
              quizId: quiz.quizId,
              title: quiz.name,
              description: quiz.description,
              attempts: quiz.attemptsOfQuiz || 0,
              points: quiz.questions?.length || 0,
              questions: quiz.questions?.length || 0,
              responses: quiz?.totalAttempts || 0,
              createdAt: new Date(quiz.createdAt).toLocaleDateString(),
              image: quiz.quizImage || "",
              type: quiz.quizType?.toLowerCase() || "free",
              isPublished: quiz.isPublished,
              isCourseQuiz: quiz.isCourseQuiz,
              isTabSwitching: quiz.isTabSwiching,
              screenshotTime: quiz.screenshotTime,
            };
          });
      } catch (error) {
        console.error(`Error fetching ${quizType} quizzes:`, error);
        return [];
      }
    },
    refetchOnWindowFocus: false,
  });

  const [activePage, setActivePage] = useState(1);
  const quizzesPerPage = 6;
  const totalPages = Math.ceil((quizzesData?.length || 0) / quizzesPerPage);

  const [
    openedCreateQuizModal,
    { close: closeCreateQuizModal, open: openCreateQuizModal },
  ] = useDisclosure(false);

  const handlePageChange = (page) => {
    setActivePage(page);
  };

  const currentPageData =
    quizzesData?.slice(
      (activePage - 1) * quizzesPerPage,
      activePage * quizzesPerPage
    ) || [];

  return (
    <Box>
      <Box className="my-4 space-y-6">
        {isQuizzesFetching ? (
          <Center style={{ height: "100%" }}>
            <Loader />
          </Center>
        ) : (
          <>
            {currentPageData.length > 0 ? (
              <>
                {currentPageData.map((quiz) => (
                  <QuizCards
                    key={quiz.id}
                    quiz={quiz}
                    quizId={quiz.quizId}
                    quizType={quiz.type}
                    title={quiz.title}
                    description={quiz.description}
                    attempts={quiz.attempts}
                    points={quiz.points}
                    questions={quiz.questions}
                    responses={quiz.responses}
                    createdAt={quiz.createdAt}
                    image={quiz.quizImage}
                    openCreateQuizModal={openCreateQuizModal}
                    refetch={refetch}
                  />
                ))}
                <Group
                  position="apart"
                  mt="md"
                  className="flex justify-between items-center"
                >
                  <div className="flex items-center">
                    <Text size="sm" mr="xs" className="text-gray-300">
                      Page
                    </Text>
                    <Select
                      value={activePage.toString()}
                      allowDeselect={false}
                      onChange={(value) => handlePageChange(Number(value))}
                      data={Array.from({ length: totalPages }, (_, index) => ({
                        value: (index + 1).toString(),
                        label: (index + 1).toString(),
                      }))}
                      className="w-[60px]"
                      styles={{
                        input: {
                          backgroundColor: "#1A1A1B",
                          color: "#fff",
                          border: "1px solid #4b4b4b",
                          "&[data-active]": {
                            backgroundColor: "red",
                            color: "white",
                          },
                        },
                        dropdown: {
                          backgroundColor: "#1A1A1B",
                          border: "1px solid #4b4b4b",
                        },
                        option: {
                          color: "#fff",
                          "&[data-hovered]": {
                            backgroundColor: "#333333",
                          },
                          "&[data-checked]": {
                            backgroundColor: "#427A8A",
                            color: "#fff",
                          },
                        },
                      }}
                    />
                    <Text size="sm" mr="xs" className="text-gray-300">
                      of {totalPages}
                    </Text>
                  </div>
                  <Pagination
                    total={totalPages}
                    page={activePage}
                    onChange={handlePageChange}
                    withEdges
                    className="flex justify-center items-center"
                    radius="md"
                    nextIcon={IconChevronRight}
                    previousIcon={IconChevronLeft}
                    firstIcon={IconChevronsLeft}
                    lastIcon={IconChevronsRight}
                  />
                </Group>
              </>
            ) : (
              <Text
                mt={10}
                c="var(--textBlack)"
                fw={500}
                size="18px"
                className="text-center"
              >
                No {quizTypeMapping[quizType]?.toLowerCase()} found
              </Text>
            )}
          </>
        )}
      </Box>
      <CreateQuiz
        opened={openedCreateQuizModal}
        onClose={closeCreateQuizModal}
      />
    </Box>
  );
};

export default AdminQuizPage;
