// src/components/QuizTable/index.jsx
import {
  Table,
  Group,
  Button,
  Pagination,
  Text,
  Image,
  Select,
  Badge,
  TextInput,
} from "@mantine/core";
import {
  IconChevronLeft,
  IconChevronRight,
  IconChevronsLeft,
  IconChevronsRight,
  IconCircleCheck,
  IconCircleX,
  IconEdit,
  IconSearch,
} from "@tabler/icons-react";
import { useState } from "react";
import SearchInput from "../../../../../components/CustomSearchField";
import { View } from "../../../../../utils/SvgIcons";
import { useNavigate } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { api } from "../../../../../config/api";
import { API_URL } from "../../../../../config";

const mockQuizzes = [
  {
    _id: "1",
    icon: "https://via.placeholder.com/40",
    title: "Certified ISO 27001",
    questions: 80,
    score: "85%",
    timeTaken: "28 mins",
    result: "Pass",
  },
  {
    _id: "2",
    icon: "https://via.placeholder.com/40",
    title: "Advanced Design",
    questions: 50,
    score: "92%",
    timeTaken: "22 mins",
    result: "Pass",
  },
  {
    _id: "3",
    icon: "https://via.placeholder.com/40",
    title: "Internal Audit",
    questions: 15,
    score: "65%",
    timeTaken: "12 mins",
    result: "Fail",
  },
];

const ResultBadge = ({ result }) => {
  const isPass = result === "Pass";

  return (
    <Badge
      leftSection={
        isPass ? (
          <IconCircleCheck size={14} className="stroke-[#1F9254]" />
        ) : (
          <IconCircleX size={14} className="stroke-[#F04438]" />
        )
      }
      variant="light"
      color={isPass ? "teal" : "red"}
      styles={(theme) => ({
        root: {
          backgroundColor: isPass ? "#E7F6EC" : "#FFE7E7",
          color: isPass ? "#1F9254" : "#F04438",
          paddingLeft: theme.spacing.xs,
          paddingRight: theme.spacing.sm,
          height: 24,
        },
        leftSection: {
          marginRight: 4,
        },
        inner: {
          fontSize: "13px",
          fontWeight: 500,
        },
      })}
    >
      {result}
    </Badge>
  );
};

export default function QuizTable({
  data = mockQuizzes,
  id,
  onSearchChange,
  showSearch = true,
  showPagination = true,
  columns = ["name", "score", "timeTaken", "result", "actions"],
}) {
  const [activePage, setActivePage] = useState(1);
  const [searchQuery, setSearchQuery] = useState("");
  const itemsPerPage = 5;

  const { data: reports = [] } = useQuery({
    queryKey: ["reports", searchQuery],
    queryFn: async () => {
      try {
        const res = await api.get(
          `${API_URL}/analytics/get-quiz-reports/${id}${
            searchQuery ? `?search=${searchQuery}` : ""
          }`
        );
        return res?.data?.data;
      } catch (error) {
        console.error("Error fetching certificates:", error);
        return [];
      }
    },
    refetchOnWindowFocus: false,
  });

  const navigate = useNavigate();

  const handleSearchChange = (e) => {
    setSearchQuery(e.target.value);
    setActivePage(1); // Reset to first page on search
  };

  const totalPages = Math.ceil(reports.length / itemsPerPage);
  const paginatedData = reports.slice(
    (activePage - 1) * itemsPerPage,
    activePage * itemsPerPage
  );

  const handleView = (quiz) => {
    navigate(`/exam-result/${quiz?.reportId}`);
  };

  const rows = paginatedData.map((quiz, index) => (
    <>
      <tr
        key={quiz._id}
        className="border-b-[1px] border-gray-200 last:border-none"
      >
        {columns.includes("name") && (
          <td className="py-4 px-6">
            <Group>
              <Image src={quiz.icon} className="w-10 h-10" />
              <div>
                <Text
                  weight={800}
                  className="text-[15px] font-[600] text-darkText"
                >
                  {quiz?.userName}
                </Text>
                {/* <Text size="xs" className="text-textColor">
                  {quiz.questions} Questions
                </Text> */}
              </div>
            </Group>
          </td>
        )}
        {columns.includes("score") && (
          <td className="py-4 px-6">
            <Text size="sm" weight={500} className="text-primary">
              {parseFloat(quiz.score).toFixed(2)}%
            </Text>
          </td>
        )}

        {columns.includes("timeTaken") && (
          <td className="py-4 px-6">
            <Text size="sm" weight={500}>
              {quiz.timeTaken}
            </Text>
          </td>
        )}

        {columns.includes("result") && (
          <td className="py-4 px-6">
            <ResultBadge result={quiz.result} />
          </td>
        )}

        {columns.includes("actions") && (
          <td className="py-4 px-6">
            <Group spacing={6}>
              <Button
                variant="subtle"
                color="gray"
                onClick={() => handleView(quiz)}
              >
                <View />
              </Button>
            </Group>
          </td>
        )}
      </tr>
      {index < paginatedData.length - 1 && (
        <tr>
          <td colSpan="6">
            <div className="border-t border-dashed border-gray-300" />
          </td>
        </tr>
      )}
    </>
  ));

  return (
    <div className="rounded-2xl p-1 lg:p-4">
      <Group position="apart" mb="md" className="flex justify-between">
        {showSearch && (
          <TextInput
            placeholder="Search..."
            onChange={handleSearchChange}
            value={searchQuery}
            leftSection={<IconSearch size={18} className="text-[#747474]" />}
            radius="xl"
            size="sm"
            h={40}
            className="border-[1px] border-[#A9A9A91A] rounded-2xl"
            styles={{
              input: {
                backgroundColor: "#ffff",
                width: "300px",
                color: "#A1A1A1",
                paddingLeft: "40px",
                fontSize: "14px",
              },
            }}
          />
        )}
      </Group>

      <div className="overflow-auto w-full custom-scrollbar">
        <Table
          verticalSpacing="sm"
          highlightOnHover
          className="border-separate w-full"
          style={{ borderCollapse: "separate", borderSpacing: "0 10px" }}
        >
          <thead className="bg-white bg-opacity-70 rounded-2xl">
            <tr>
              {columns.includes("name") && (
                <th className="px-6 py-3 text-left text-gray-500 font-medium text-sm rounded-l-2xl">
                  Name
                </th>
              )}
              {columns.includes("score") && (
                <th className="px-6 py-3 text-left text-gray-500 font-medium text-sm">
                  Score
                </th>
              )}
              {columns.includes("timeTaken") && (
                <th className="px-6 py-3 text-left text-gray-500 font-medium text-sm">
                  Time Taken
                </th>
              )}
              {columns.includes("result") && (
                <th className="px-6 py-3 text-left text-gray-500 font-medium text-sm">
                  Result
                </th>
              )}
              {columns.includes("actions") && (
                <th className="px-6 py-3 text-left text-gray-500 font-medium text-sm rounded-r-2xl">
                  Report
                </th>
              )}
            </tr>
          </thead>
          <tbody>{rows}</tbody>
        </Table>
      </div>

      {showPagination && (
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
              onChange={(value) => setActivePage(Number(value))}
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
            onChange={setActivePage}
            withEdges
            className="flex justify-center items-center"
            radius="md"
            nextIcon={IconChevronRight}
            previousIcon={IconChevronLeft}
            firstIcon={IconChevronsLeft}
            lastIcon={IconChevronsRight}
          />
        </Group>
      )}
    </div>
  );
}
