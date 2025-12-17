import { Box, Center, Flex, Loader, Text } from "@mantine/core";
import { useMediaQuery } from "@mantine/hooks";
import CourseOverviewHeader from "../../../components/Courses/CourseOverviewHeader";
import CourseOverviewCard from "../../../components/Cards/CourseOverviewCard";
import CourseSkillsContainer from "../../../components/Courses/CourseSkillsContainer";
import CourseContentList from "../../../components/Courses/CourseContentList";
import { useLocation, useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { api } from "../../../config/api";
import { API_URL } from "../../../config";
import DOMPurify from "dompurify";
import { useState } from "react";

const CourseOverview = () => {
  const { courseId } = useParams();
  const [lecture, setLecture] = useState(null);
  const { state } = useLocation();
  const status = state?.status;

  console.log(`Course status: ${status}`);

  const lg = useMediaQuery("(min-width: 1300px)");

  const {
    data: course,
    isFetching: isCourseFetching,
    isError,
  } = useQuery({
    queryKey: ["get-course-by-id", courseId, status],
    queryFn: async () => {
      try {
        let url = `${API_URL}/course/${courseId}`;

        let data = null;
        if (status === "purchased") {
          url = `${API_URL}/purchase/${courseId}`;
          const res = await api.get(url);
          data = res?.data?.data?.course;
          return data;
        } else {
          const res = await api.get(url);
          data = res?.data;
          return data;
        }
      } catch {
        return {};
      }
    },
    enabled: !!courseId,
    refetchOnWindowFocus: false,
  });

  console.log("course------------->", course);

  if (isError || !course?.data) {
    return (
      <Center style={{ height: "100vh" }}>
        <Text size="lg" fw={500} c="dimmed">
          No course found
        </Text>
      </Center>
    );
  }

  return (
    <Box>
      {isCourseFetching ? (
        <Center style={{ height: "100%" }}>
          <Loader />
        </Center>
      ) : (
        <Box>
          <CourseOverviewHeader course={course?.data} />
          <Box>
            <Flex
              gap={30}
              direction={lg ? "row" : "column-reverse"}
              w={"100%"}
              mt={40}
              align={"flex-start"}
              justify={"space-between"}
            >
              <CourseSkillsContainer skills={course?.data?.courseSkills} />
              <Box
                mt={lg ? -220 : 0}
                mr={lg ? 30 : 0}
                w={lg ? "unset" : "100%"}
              >
                <CourseOverviewCard
                  course={course?.data}
                  status={course?.isCoursePurchased ? "purchased" : ""}
                />
              </Box>
            </Flex>
          </Box>
          <Box maw={900}>
            <Box mt={40}>
              <Text size="18px" c={"white"} fw={600}>
                Requirements
              </Text>
              <Box
                classNames={{ itemLabel: "text-[14px]" }}
                // listStyleType="disc"
                mt={15}
              >
                {course?.data?.courseRequirements?.length > 0 ? (
                  course?.data?.courseRequirements?.map((requirement, idx) => (
                    <Text
                      key={idx}
                      size="14px"
                      className="text-gray-300"
                      dangerouslySetInnerHTML={{
                        __html: DOMPurify.sanitize(requirement),
                      }}
                    />
                  ))
                ) : (
                  <></>
                )}
              </Box>
            </Box>
            <Box mt={40}>
              <Text size="18px" c={"white"} fw={600}>
                Description
              </Text>
              <Text
                lh={"24px"}
                mt={15}
                size="14px"
                className="text-gray-300"
                dangerouslySetInnerHTML={{
                  __html: DOMPurify.sanitize(course?.data?.description),
                }}
              />
            </Box>
            {/* <CourseContentList course={course?.data} setLecture={setLecture} /> */}
          </Box>  
        </Box>
      )}
    </Box>
  );
};

export default CourseOverview;
