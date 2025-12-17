import { Box, Center, Flex, Loader, SimpleGrid, Text } from "@mantine/core";
import CourseProgressCard from "../../../components/Cards/CourseProgressCard";
import { api } from "../../../config/api";
import { API_URL } from "../../../config";
import { useQuery } from "@tanstack/react-query";
import { getCourseTypeImage } from "../../../utils/constants";
import { getCourseProgress } from "../../../utils";

const ContinueCourses = () => {

  const {
    data: lastOpenedCourses,
    isFetching: isLastOpenedCoursesFetching,
  } = useQuery({
    queryKey: ['get-last-opened-courses'],
    queryFn: async () => {
      try {
        const res = await api.get(`${API_URL}/purchase/in-progress?limit=5`);
        const data = res?.data?.data;
        return data;
      } catch {
        return [];
      }
    },
    refetchOnWindowFocus: false,
  });

  const {
    data: inprogressCoursesData,
    isFetching: isInprogressCoursesFetching,
  } = useQuery({
    queryKey: ['get-inprogress-courses'],
    queryFn: async () => {
      try {
        const res = await api.get(`${API_URL}/purchase/in-progress?skip=5`);
        const data = res?.data?.data;
        return data;
      } catch {
        return [];
      }
    },
    refetchOnWindowFocus: false,
  });

  return (
    <Box>
      {isLastOpenedCoursesFetching ?
        <Center style={{ height: "100%" }}>
          <Loader />
        </Center> :
        <>
          {lastOpenedCourses?.length > 0 ?
            <Box>
              <Flex align={"center"} justify={"space-between"}>
                <Text size="22px" fw={700}>
                  Last opened courses
                </Text>
              </Flex>
              <Flex className="space-x-0 xl:space-x-10 w-full flex-col xl:flex-row ">
                <Box my={20} className="w-full">
                  <CourseProgressCard
                    key={lastOpenedCourses[0]?._id}
                    cardTitle={lastOpenedCourses[0]?.course?.courseName}
                    cardText={
                      `• ${(lastOpenedCourses[0]?.lectures?.filter(lecture => lecture?.progress === 100)?.length)}/${lastOpenedCourses[0]?.course?.lectures?.length} lectures`
                    }
                    progress={getCourseProgress(lastOpenedCourses[0])}
                    cardImageSrc={null}
                    video={true}
                  />
                </Box>
                {lastOpenedCourses?.length > 1 ?
                  <Box my={20} className="w-full">
                    <SimpleGrid
                      cols={{ base: 1, sm: 2, md: 2, lg: 2 }}
                      spacing={{ base: 10, sm: 20 }}
                      verticalSpacing={{ base: "md", sm: "xl" }}
                    >
                      {lastOpenedCourses.slice(1)?.map((lastOpenedCourse) => {
                        return (
                          <CourseProgressCard
                            key={lastOpenedCourse?._id}
                            cardTitle={lastOpenedCourse?.course?.courseName}
                            cardImageSrc={getCourseTypeImage(lastOpenedCourse?.course?.courseType)}
                            cardText={
                              `• ${(lastOpenedCourse?.lectures?.filter(lecture => lecture?.progress === 100)?.length)}/${lastOpenedCourse?.course?.lectures?.length} lectures`
                            }
                            video={false}
                            progress={getCourseProgress(lastOpenedCourse)}
                          />
                        )
                      })}
                    </SimpleGrid>
                  </Box> :
                  <></>
                }
              </Flex>
            </Box>
            :
            <Text mt={10} c={"var(--textBlack)"} fw={500} size="20px" className="text-center">No in-progress courses yet</Text>
          }
        </>
      }

      {isInprogressCoursesFetching ?
        <Center style={{ height: "100%" }}>
          <Loader />
        </Center>
        :
        <>
          {inprogressCoursesData?.length > 0 ? <Box>
            <Flex mt={50} align={"center"} justify={"space-between"}>
              <Flex align={"center"} gap={10}>
                <Text size="22px" fw={700}>
                  Continue Courses
                </Text>
              </Flex>
            </Flex>
            <Box my={20}>
              <SimpleGrid
                cols={{ base: 1, sm: 2, md: 2, lg: 4 }}
                spacing={{ base: 10, sm: 20 }}
                verticalSpacing={{ base: "md", sm: "xl" }}
              >
                {inprogressCoursesData?.map((inprogressCourse) => {
                  return (
                    <CourseProgressCard
                      key={inprogressCourse?._id}
                      cardTitle={inprogressCourse?.course?.courseName}
                      cardImageSrc={getCourseTypeImage(inprogressCourse?.course?.courseType)}
                      cardText={
                        `• ${(inprogressCourse?.lectures?.filter(lecture => lecture?.progress === 100)?.length)}/${inprogressCourse?.course?.lectures?.length} lectures`
                      }
                      progress={getCourseProgress(inprogressCourse)}
                    />
                  )
                })}
              </SimpleGrid>
            </Box>
          </Box>
            :
            <></>
          }
        </>
      }
    </Box >
  );
};

export default ContinueCourses;
