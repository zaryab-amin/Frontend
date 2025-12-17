import {
  Table,
  Badge,
  Group,
  Button,
  Pagination,
  Progress,
  Text,
  Image,
  Select,
  Flex,
  Center,
  Loader,
} from "@mantine/core";
import {
  IconCheck,
  IconHourglass,
  IconChevronLeft,
  IconChevronRight,
  IconChevronsLeft,
  IconChevronsRight,
} from "@tabler/icons-react";
import { useState } from "react";
import SearchInput from "../../../../components/CustomSearchField/index";
import CustomSegmentedControl from "../../../../components/CustomSegmentedControl";
import { useQuery } from "@tanstack/react-query";
import { api } from "../../../../config/api";
import { API_URL } from "../../../../config";
import { getCourseTypeImage } from "../../../../utils/constants";
import dayjs from "dayjs";
import { useNavigate } from "react-router-dom";
import { Calendar, View, Wallet } from "../../../../utils/SvgIcons";
import { getCourseProgress } from "../../../../utils";
import { useDebouncedValue } from "@mantine/hooks";

export default function CoursesTable({
  onSearchChange,
  showSearch = true,
  showSegmentControl = true,
  showPagination = true,
  columns = ["title", "progress", "status", "date", "price", "actions"],
}) {
  const navigate = useNavigate();

  const [activePage, setActivePage] = useState(1);
  const [tab, setTab] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");

  const { data: inProgressCourses, isFetching: isInProgressCoursesFetching } =
    useQuery({
      queryKey: ["get-inprogress-courses", tab, searchQuery],
      queryFn: async () => {
        try {
          let courseFilter = tab;
          const res = await api.get(
            `${API_URL}/purchase/in-progress?limit=5&skip=${
              (activePage - 1) * 5
            }&courseFilter=${courseFilter}&search=${searchQuery}`
          );
          const data = res?.data?.data;
          const totalPages = res?.data?.totalPages;
          return { data, totalPages };
        } catch {
          return {};
        }
      },
      refetchOnWindowFocus: false,
    });

  // Handler for pagination change
  const handlePageChange = (page) => {
    setActivePage(page);
  };

  function getProgressColor(progress) {
    if (progress < 30) return "red";
    if (progress < 60) return "yellow";
    if (progress < 100) return "teal";
    return "green";
  }

  const navigateToCourseDetail = (courseId) => {
    navigate(`/course/${courseId}/overview`);
  };

  const handleSegmentChange = (value) => {
    setTab(value);
    setActivePage(1);
  };

  const handleSearchChange = (e) => {
    setSearchQuery(e.target.value);
    setActivePage(1);
  };

  const rows = inProgressCourses?.data?.length ? (
    inProgressCourses?.data?.map((course, index) => {
      const courseProgress = getCourseProgress(course);
      return (
        <>
          <tr
            key={course?._id}
            className="border-b-[1px] border-[#4b4b4b] last:border-none"
          >
            {columns.includes("title") && (
              <td className="py-4 px-6 bg-[var(--bgGrey)]">
                <Group>
                  <Image
                    src={getCourseTypeImage(course?.course?.courseType)}
                    className="w-10 h-10"
                  />
                  <div>
                    <Text weight={600} className="text-white text-[15px]">
                      {course?.course?.courseName}
                    </Text>
                    <Text size="xs" className="text-gray-300">
                      {course?.course?.difficultyLevel} •{" "}
                      {course?.course?.lectures?.length} lectures
                    </Text>
                  </div>
                </Group>
              </td>
            )}
            {columns.includes("progress") && (
              <td className="py-1 px-4 bg-[var(--bgGrey)]">
                <Group>
                  <Progress
                    value={courseProgress}
                    size="md"
                    color={getProgressColor(courseProgress)}
                    className="w-40"
                  />
                  <Text size="sm" weight={500} color="white">
                    {courseProgress}%
                  </Text>
                </Group>
              </td>
            )}
            {columns.includes("status") && (
              <td className="py-1 px-4 bg-[var(--bgGrey)]">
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
              </td>
            )}
            {columns.includes("date") && (
              <td className="py-4 px-6 bg-[var(--bgGrey)]">
                <Group spacing={6}>
                  <Calendar color="white" />
                  <Text size="sm" color="gray-300">
                    {dayjs(course?.createdAt).format("MMM DD, YYYY")}
                  </Text>
                </Group>
              </td>
            )}
            {columns.includes("price") && (
              <td className="py-4 px-6 bg-[var(--bgGrey)] flex space-x-2 mt-[5px]">
                <Wallet color="white" />
                <Text size="sm" weight={500} className="text-gray-300 mt-1">
                  {course?.course?.coursePrice}
                </Text>
              </td>
            )}
            {columns.includes("actions") && (
              <td className="py-4 px-6 bg-[var(--bgGrey)]">
                <Flex align={"center"}>
                  <Button
                    variant="subtle"
                    color="gray"
                    onClick={() => navigateToCourseDetail(course?.course?._id)}
                  >
                    <View color="white" />
                  </Button>
                </Flex>
              </td>
            )}
          </tr>
          {index < inProgressCourses?.data?.length - 1 && (
            <tr>
              <td colSpan="6">
                <div className="border-t border-dashed border-[#4b4b4b]" />
              </td>
            </tr>
          )}
        </>
      );
    })
  ) : (
    <tr className="border-b-[1px] border-[#4b4b4b] last:border-none">
      <td colSpan="6">
        <Text mt={10} className="text-center text-gray-300" fw={500}>
          No courses available
        </Text>
      </td>
    </tr>
  );

  return (
    <div className="rounded-2xl p-1 lg:p-4 bg-[var(--bgGrey)]">
      <Group position="apart" mb="md" className="flex justify-between">
        <div className="flex flex-col lg:flex-row space-y-2 lg:space-x-8">
          <h1 className="text-white text-[20px] font-bold mt-2">Your Courses</h1>

          {showSegmentControl && (
            <CustomSegmentedControl
              options={[
                { label: "All", value: "all" },
                { label: "In Progress", value: "inprogress" },
                { label: "Completed", value: "completed" },
              ]}
              defaultValue="all"
              value={tab}
              onChange={handleSegmentChange}
            />
          )}
        </div>

        {showSearch && (
          <SearchInput
            placeholder="Search..."
            value={searchQuery}
            onChange={handleSearchChange}
          />
        )}
      </Group>

      {isInProgressCoursesFetching ? (
        <Center style={{ height: "100%", backgroundColor: "#1a1a1a" }}>
          <Loader color="white" />
        </Center>
      ) : (
        <div className="overflow-auto w-full custom-scrollbar">
          <Table
            verticalSpacing="sm"
            highlightOnHover
            className="border-separate w-full"
            style={{ borderCollapse: "separate", borderSpacing: "0 10px" }}
          >
            <thead className="bg-[var(--bgGrey)] rounded-2xl">
              <tr>
                {columns.includes("title") && (
                  <th className="px-6 py-3 text-left text-gray-300 font-medium text-sm rounded-l-2xl">
                    Course Name
                  </th>
                )}
                {columns.includes("progress") && (
                  <th className="px-6 py-3 text-left text-gray-300 font-medium text-sm">
                    Progress
                  </th>
                )}
                {columns.includes("status") && (
                  <th className="px-6 py-3 text-left text-gray-300 font-medium text-sm">
                    Status
                  </th>
                )}
                {columns.includes("date") && (
                  <th className="px-6 py-3 text-left text-gray-300 font-medium text-sm">
                    Starting Date
                  </th>
                )}
                {columns.includes("price") && (
                  <th className="px-6 py-3 text-left text-gray-300 font-medium text-sm">
                    Price
                  </th>
                )}
                {columns.includes("actions") && (
                  <th className="px-6 py-3 text-left text-gray-300 font-medium text-sm rounded-r-2xl">
                    Action
                  </th>
                )}
              </tr>
            </thead>
            <tbody>{rows}</tbody>
          </Table>
        </div>
      )}

      {showPagination && inProgressCourses?.totalPages > 0 && (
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
              data={Array.from(
                { length: inProgressCourses?.totalPages },
                (_, index) => ({
                  value: (index + 1).toString(),
                  label: (index + 1).toString(),
                })
              )}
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
              of {inProgressCourses?.totalPages}
            </Text>
          </div>

          <Pagination
            total={inProgressCourses?.totalPages}
            page={activePage}
            onChange={handlePageChange}
            withEdges
            className="flex justify-center items-center"
            radius="md"
            nextIcon={<IconChevronRight color="white" />}
            previousIcon={<IconChevronLeft color="white" />}
            firstIcon={<IconChevronsLeft color="white" />}
            lastIcon={<IconChevronsRight color="white" />}
          />
        </Group>
      )}
    </div>
  );
}