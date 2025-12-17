import {
  Table,
  Badge,
  Group,
  Button,
  Progress,
  Text,
  Image,
  Flex,
  Box,
  Center,
  Loader,
} from "@mantine/core";
import { IconCheck, IconHourglass } from "@tabler/icons-react";
import CustomSegmentedControl from "../../../../../components/CustomSegmentedControl";
import React, { useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { getCourseTypeImage } from "../../../../../utils/constants";
import { getCourseProgress } from "../../../../../utils";

export default function CoursesTable({
  data = [], // Default to an empty array if data is undefined or null
  onSegmentChange,
  activeSegment,
  showSegmentControl = true,
  isLoading,
  columns = ["title", "progress", "status"],
}) {
  const navigate = useNavigate();

  const filteredData = useMemo(() => {
    console.log("data------------->", data);
    return data.filter((course) => {
      const progress = getCourseProgress(course);

      console.log("progress", progress);
      switch (activeSegment) {
        case "inProgress":
          return progress < 100;
        case "completed":
          return progress === 100;
        default:
          return true;
      }
    });
  }, [data, activeSegment]);

  const handleSegmentChange = (value) => {
    if (onSegmentChange) {
      onSegmentChange(value);
    }
  };

  console.log({ activeSegment });

  function getProgressColor(progress) {
    if (progress < 30) return "red";
    if (progress < 60) return "yellow";
    if (progress < 100) return "teal";
    return "green";
  }

  const navigateToCourses = () => {
    navigate("/courses");
  };

  if (!data?.length) {
    return (
      <div className="rounded-2xl h-full bg-[var(--bgGrey)]">
        <Group position="apart" mb="md" className="flex justify-between">
          <Box className="flex space-x-10 justify-center items-center">
            <h1 className="text-white text-[19px] font-semibold">Your Courses</h1>
            {showSegmentControl && (
              <div className="mt-3">
                <CustomSegmentedControl
                  options={[
                    { label: "All", value: "all" },
                    { label: "In Progress", value: "inProgress" },
                    { label: "Completed", value: "completed" },
                  ]}
                  value={activeSegment}
                  onChange={onSegmentChange}
                />
              </div>
            )}
          </Box>
        </Group>
        <Flex align="center" justify="center" h="full">
          <Text className="text-center text-gray-300" fw={500}>
            No courses available
          </Text>
        </Flex>
      </div>
    );
  }

  const rows = filteredData?.map((course, index) => {
    const courseProgress = getCourseProgress(course);

    return (
      <React.Fragment key={index}>
        <tr className="rounded-xl" style={{ borderSpacing: "0 10px" }}>
          {columns.includes("title") && (
            <td className="px-4 py-2" style={{ verticalAlign: "middle" }}>
              <Group position="left" spacing="xs" align="center">
                <Image
                  src={getCourseTypeImage(course?.course?.courseType)}
                  className="w-10 h-10"
                />
                <div>
                  <Text weight={600} className="text-white text-[15px]">
                    {course?.course?.courseName}
                  </Text>
                  <Text size="xs" className="text-gray-300">
                    {course?.course.difficultyLevel} •{" "}
                    {course?.course.lectures?.length} lectures
                  </Text>
                </div>
              </Group>
            </td>
          )}
          {columns.includes("progress") && (
            <td className="px-4 py-2" style={{ verticalAlign: "middle" }}>
              <Group position="center" spacing="xs" align="center">
                <Progress
                  value={parseFloat(courseProgress.toFixed(2))}
                  size="md"
                  color={getProgressColor(courseProgress)}
                  className="w-40"
                />
                <Text size="sm" weight={500} color="white">
                  {courseProgress.toFixed(2)}%
                </Text>
              </Group>
            </td>
          )}
          {columns.includes("status") && (
            <td className="px-4 py-2" style={{ verticalAlign: "middle" }}>
              <Group position="right" align="center">
              <Badge
                size="lg"
                color="gray"
                variant="outline"
                leftSection={
                  courseProgress === 100 ? (
                    <IconCheck size={16} color="green" />
                  ) : (
                    <IconHourglass size={16} color="orange" />
                  )
                }
                className="rounded-md px-3 py-1 border-[#4b4b4b] font-medium text-gray-300"
                style={{
                  borderColor: "#4b4b4b",
                  display: "flex",
                  alignItems: "center",
                }}
              >
                {courseProgress === 100 ? "COMPLETED" : "IN PROGRESS"}
              </Badge>
              </Group>
            </td>
          )}
        </tr>
        {index < data.length - 1 && (
          <tr>
            <td colSpan="5">
              <div className="border-t border-dashed border-[#4b4b4b] my-2" />
            </td>
          </tr>
        )}
      </React.Fragment>
    );
  });

  return (
    <div className="rounded-2xl bg-[var(--bgGrey)]">
      <Group position="apart" mb="md" className="flex justify-between">
        <Box className="flex flex-col lg:flex-row lg:space-x-10 justify-start lg:justify-center items-start lg:items-center">
          <h1 className="text-white text-[19px] font-semibold">Your Courses</h1>

          {showSegmentControl && (
            <div className="mt-3 flex items-start">
              <CustomSegmentedControl
                options={[
                  { label: "All", value: "all" },
                  { label: "In Progress", value: "inProgress" },
                  { label: "Completed", value: "completed" },
                ]}
                value={activeSegment}
                onChange={handleSegmentChange}
              />
            </div>
          )}
        </Box>

        <Button
          variant="outline"
          size="sm"
          radius="md"
          color="gray"
          className="!text-white !bg-[#121416] hover:!bg-[#2a2a2a] border border-[#3a3a3a] rounded-xl px-4 h-12 transition-colors"
          styles={{
            root: {
              borderColor: "#4b4b4b",
            },
          }}
          onClick={navigateToCourses}
        >
          See All
        </Button>
      </Group>

      {isLoading ? (
        <Center style={{ height: "100%", backgroundColor: "#1a1a1a" }}>
          <Loader color="white" />
        </Center>
      ) : (
        <div className="overflow-auto w-full custom-scrollbar">
          <Table
            verticalSpacing="sm"
            highlightOnHover
            className="border-separate "
            style={{
              borderCollapse: "separate",
              borderSpacing: "0 10px",
            }}
          >
            <thead className="bg-[var(--bgGrey)] rounded-2xl">
              <tr>
                {columns.includes("title") && (
                  <th className="px-4 py-3 rounded-l-2xl text-gray-300 font-medium text-[14px] text-left">
                    Course Name
                  </th>
                )}
                {columns.includes("progress") && (
                  <th className="px-4 py-3 text-gray-300 font-medium text-[14px] !text-center">
                    Progress
                  </th>
                )}
                {columns.includes("status") && (
                  <th className="px-4 py-3 rounded-r-2xl text-gray-300 font-medium text-[14px] text-right">
                    Status
                  </th>
                )}
              </tr>
            </thead>
            <tbody>{rows}</tbody>
          </Table>
        </div>
      )}
    </div>
  );
}