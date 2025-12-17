import {
  Flex,
  Text,
  Select,
  Box,
  Center,
  Loader,
  Pagination,
  Group,
} from "@mantine/core";
import {
  IconChevronLeft,
  IconChevronRight,
  IconChevronsLeft,
  IconChevronsRight,
} from "@tabler/icons-react";
import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { api } from "../../../config/api";
import { API_URL } from "../../../config";
import QuizCards from "../Quiz/components/QuizCards";
import { useNavigate } from "react-router-dom";

const MarketPlaceQuiz = () => {
  // const quizTypeMapping = {
  //   premium: "Premium Quizzes",
  //   attempted: "Attempted Quizzes",
  //   invited: "Invited Quizzes",
  //   purchased: "Purchased Quizzes",
  // };

  const [quizType] = useState("premium");
  const [activePage, setActivePage] = useState(1);
  const navigate = useNavigate();

  const {
    data: quizData,
    isFetching: isQuizzesFetching,
    // refetch,
  } = useQuery({
    queryKey: ["get-quizzes-for-market-place", quizType],
    queryFn: async () => {
      try {
        // if (quizType === "free") {
        const res = await api.get(`${API_URL}/quiz/getMarketPlaceQuizzes`);
        const data = res?.data?.data;
        return data;
        // }
        // if (courseType === "all") {
        //   const res = await api.get(`${API_URL}/course/getMarketPlaceCourses?${queryString}`);
        //   const data = res?.data?.data;
        //   return data;
        // }
        // if (courseType === "premium") {
        //   const res = await api.get(
        //     `${API_URL}/course/getMarketPlaceCourses?courseType=premium&${queryString}`
        //   );
        //   const data = res?.data?.data;
        //   return data;
        // }
        // return [];
      } catch {
        return [];
      }
    },
    refetchOnWindowFocus: false,
  });

  const quizzesPerPage = 6; // Define how many courses per page
  const totalPages = Math.ceil(quizData?.length / quizzesPerPage);

  const handlePageChange = (page) => {
    setActivePage(page);
  };

  // Safely access the quizzes data for the current page
  const currentPageData = quizData?.slice(
    (activePage - 1) * quizzesPerPage,
    activePage * quizzesPerPage
  );

  const handleExam = (quiz, purchaseId) => {
    navigate(`exam/${quiz?._id}?purchaseId=${purchaseId}`);
  };

  return (
    <div>
      <Flex mt={20} align={"center"} justify={"space-between"}>
        <Flex align={"center"} gap={20} className="lg:w-[50%]">
          {/* <Text className="text-primaryText text-[14px] lg:text-[22px] font-semibold w-full">
            {quizTypeMapping[quizType]}
          </Text> */}
        </Flex>
        <Flex align={"center"} gap={10}>
          {/* <Select
            rightSection={<IconChevronDown size={16} />}
            classNames={{
              input:
                "text-xs sm:text-sm md:text-base !text-[var(--primaryBlue)] !font-semibold w-full sm:w-auto md:min-w-[200px] py-2",
              dropdown: "mt-1 text-xs sm:text-sm md:text-base",
              item: "text-xs sm:text-sm md:text-base px-2 sm:px-3 py-1 sm:py-2",
            }}
            allowDeselect={false}
            data={[
              { value: "all", label: "All courses" },
              { value: "free", label: "Free courses" },
              { value: "premium", label: "Premium courses" },
            ]}
            value={courseType}
            onChange={setCourseType}
          /> */}
        </Flex>
      </Flex>
      <Box my={20}>
        {isQuizzesFetching ? (
          <Center style={{ height: "100%" }}>
            <Loader />
          </Center>
        ) : (
          <>
            {quizData?.length > 0 ? (
              <>
                {(currentPageData || [])?.map((data, index) => {
                  console.log(data);
                  return (
                    <>
                      <QuizCards
                        purchased={data?.isPurchased}
                        quizType={quizType}
                        key={index}
                        quizId={data._id}
                        title={data?.name}
                        description={data?.description}
                        attempts={data?.attemptsOfQuiz}
                        points={data?.questions?.length}
                        questions={data?.questions}
                        price={data?.quizPrice}
                        image={data?.quizImage}
                        handleExam={() => handleExam(data, data?.purchaseId)}
                      />
                    </>
                  );
                })}
                <Group
                  position="apart"
                  mt="md"
                  className="flex justify-between items-center"
                >
                  <div className="flex items-center">
                    <Text size="sm" ml="xs" className="text-gray-300">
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
                    <Text size="sm" ml="xs" className="text-gray-300">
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
                c={"white"}
                fw={500}
                size="18px"
                className="text-center"
              >
                No marketplace quizzes found
              </Text>
            )}
          </>
        )}
      </Box>
    </div>
  );
};

export default MarketPlaceQuiz;
