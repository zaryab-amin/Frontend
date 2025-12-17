import {
  Box,
  Button,
  Flex,
  Paper,
  SimpleGrid,
  Text,
  Title,
} from "@mantine/core";
import { useMediaQuery } from "@mantine/hooks";
import {
  IconAntennaBars5,
  IconClock,
  IconUserFilled,
  IconUsers,
} from "@tabler/icons-react";
import DOMPurify from "dompurify";
import { useState } from "react";

const CourseOverviewHeader = ({ course }) => {
  const tagsBreadcrumbs = ["Development", "Programming languages", "Python"];
  const [isExpanded, setIsExpanded] = useState(false);

  const xxl = useMediaQuery("(min-width: 1450px)");
  const md = useMediaQuery("(min-width: 900px)");
  const sm = useMediaQuery("(min-width: 500px)");
  const xs = useMediaQuery("(min-width: 350px)");

  const difficultyLevelText = {
    beginner: "Beginner",
    intermediate: "Intermediate",
    advanced: "Advanced",
  };

  const sanitizedDescription = DOMPurify.sanitize(course?.description || "");

  const plainText = sanitizedDescription.replace(/<[^>]+>/g, ""); // Strip HTML tags

  const truncatedText =
    plainText.length > 100 ? `${plainText.slice(0, 100)}...` : plainText;
  const toggleReadMore = () => setIsExpanded(!isExpanded);
  return (
    <Paper bg={"var(--primaryBlue)"} mih={200} px={50} py={30}>
      <Flex
        mt={10}
        direction={sm ? "row" : "column"}
        align={sm ? "center" : "flex-start"}
        gap={sm ? 5 : 10}
      >
        {
          course?.categoryTags?.length > 0
            ? course?.categoryTags?.map((tag, idx) => (
                <Text
                  key={tag}
                  c={"var(--bgWhite)"}
                  size={xs ? "13px" : "11px"}
                  fw={700}
                >
                  {tag} {idx !== course?.categoryTags.length - 1 ? "> " : ""}
                </Text>
              ))
            : null
          // tagsBreadcrumbs?.map((tag, idx) => (
          //     <Text
          //       key={tag}
          //       c={"var(--bgWhite)"}
          //       size={xs ? "13px" : "11px"}
          //       fw={700}
          //     >
          //       {tag} {idx !== tagsBreadcrumbs.length - 1 ? "> " : ""}
          //     </Text>
          //   ))
        }
      </Flex>
      <Box mt={20} className="w-full">
        <Title
          size={md ? 30 : xs ? 24 : 18}
          fw={700}
          c={"var(--bgWhite)"}
          maw={xxl ? 500 : 300}
        >
          {course?.courseName}
        </Title>
        <Text
          size="15px"
          mt={15}
          c={"var(--bgWhite)"}
          maw={400}
          lh={"26px"}
          dangerouslySetInnerHTML={{
            __html: isExpanded ? sanitizedDescription : truncatedText,
          }}
        />
        {plainText.length > 100 && (
          <button
            onClick={toggleReadMore}
            className={`
            inline-flex items-center justify-center
            px-3 py-1
            text-xs font-medium
            rounded
            transition-all duration-300 ease-in-out
            transform hover:scale-105
            focus:outline-none focus:ring-1 focus:ring-offset-1 focus:ring-teal-500
            ${
              isExpanded
                ? "bg-teal-700 text-white hover:bg-teal-800"
                : "bg-teal-200 text-teal-900 border border-teal-600 hover:bg-teal-300"
            }
          `}
          >
            <span className="mr-1">
              {isExpanded ? "Read Less" : "Read More"}
            </span>
          </button>
        )}
      </Box>
      <SimpleGrid
        cols={{ base: 1, sm: 2, md: xxl ? 4 : 2 }}
        verticalSpacing={{ base: "md" }}
        maw={xxl ? 700 : 400}
        mt={25}
      >
        <Flex align={"center"} gap={5}>
          <IconClock color="var(--bgWhite)" />
          <Text size="14px" c="var(--bgWhite)">
            {course?.lectures?.length} Total lectures
          </Text>
        </Flex>
        <Flex align={"center"} gap={5}>
          <IconAntennaBars5 color="var(--bgWhite)" />
          <Text size="14px" c="var(--bgWhite)">
            {difficultyLevelText[course?.difficultyLevel] || "Beginner"}
          </Text>
        </Flex>
        {/* <Flex align={"center"} gap={5}>
          <IconUsers color="var(--bgWhite)" />
          <Text size="14px" c="var(--bgWhite)">
            12,034 students
          </Text>
        </Flex> */}
        {/* <Flex align={"center"} gap={5} className="w-[200%]">
          <IconUserFilled color="var(--bgWhite)" />
          <Box className=" w-full">
            <Text size="14px" c="var(--bgWhite)">
              by {course?.created_by?.name}
            </Text>
          </Box>
        </Flex> */}
      </SimpleGrid>
    </Paper>
  );
};

export default CourseOverviewHeader;
