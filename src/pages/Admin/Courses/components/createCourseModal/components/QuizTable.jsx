import {
  Table,
  Badge,
  Group,
  Button,
  Pagination,
  Text,
  Image,
  Switch,
  Select,
} from "@mantine/core";
import {
  IconChevronLeft,
  IconChevronRight,
  IconChevronsLeft,
  IconChevronsRight,
  IconCalendarEvent,
  IconEdit,
  IconTrash,
  IconClipboardCheck,
} from "@tabler/icons-react";
import { useState } from "react";
import SearchInput from "../../../../../../components/CustomSearchField";

const mockQuizzes = [
  {
    _id: "1",
    icon: "https://via.placeholder.com/40",
    title: "Certified ISO 27001",
    category: "Development",
    price: "$25",
    issueDate: "Aug 09, 2024",
    active: false,
    questions: 80,
    avgTime: "30 mins",
    attemptsAllowed: 2,
  },
  {
    _id: "2",
    icon: "https://via.placeholder.com/40",
    title: "Advanced Design",
    category: "UI/UX Design",
    price: "Free",
    issueDate: "Sep 12, 2024",
    active: true,
    questions: 50,
    avgTime: "25 mins",
    attemptsAllowed: 1,
  },
  {
    _id: "3",
    icon: "https://via.placeholder.com/40",
    title: "Internal Audit",
    category: "Security",
    price: "$256",
    issueDate: "Aug 09, 2024",
    active: false,
    questions: 15,
    avgTime: "15 mins",
    attemptsAllowed: 2,
  },
];

export default function QuizTable({ data = mockQuizzes, onSelect }) {
  const [activePage, setActivePage] = useState(1);
  const [itemsPerPage] = useState(5);
  const [quizData, setQuizData] = useState(data);

  const totalPages = Math.ceil(quizData.length / itemsPerPage);

  const handlePageChange = (page) => {
    setActivePage(page);
  };

  const handleActiveToggle = (quizId) => {
    setQuizData((prevData) =>
      prevData.map((quiz) =>
        quiz._id === quizId ? { ...quiz, active: !quiz.active } : quiz
      )
    );
  };

  const paginatedData = quizData.slice(
    (activePage - 1) * itemsPerPage,
    activePage * itemsPerPage
  );

  const rows = paginatedData.map((quiz) => (
    <tr
      key={quiz._id}
      className="border-b-[1px] border-gray-200 last:border-none"
    >
      <td className="py-4 px-6">
        <Text weight={800} className="text-[15px] font-[600] text-darkText">
          {quiz.title}
        </Text>
      </td>
      <td className="py-4 px-6">
        <Text size="sm" weight={500} className="text-primary">
          {quiz.questions} Questions
        </Text>
      </td>
      <td className="py-4 px-6">
        <Text size="sm" weight={500} className="text-primary">
          {quiz.attemptsAllowed} Attempts Allowed
        </Text>
      </td>

      <td className="py-4 px-6">
        <Group spacing={6}>
          <IconCalendarEvent size={16} className="text-primary" />
          <Text size="sm" color="gray">
            {quiz.issueDate}
          </Text>
        </Group>
      </td>

      <td className="py-4 px-6">
        <Button
          variant="subtle"
          color="gray"
          onClick={() => onSelect(quiz._id)}
        >
          Select
        </Button>
      </td>
    </tr>
  ));

  return (
    <div className="rounded-2xl p-1 lg:p-4 bg-card">
      <Group position="apart" mb="md" className="flex justify-between">
        <SearchInput placeholder="Search..." />
      </Group>

      <div className="overflow-auto w-full custom-scrollbar">
        <Table
          verticalSpacing="sm"
          highlightOnHover
          className="border-separate w-full bg-card"
          style={{ borderCollapse: "separate", borderSpacing: "0 10px" }}
        >
          <thead className="bg-slate-200 bg-opacity-70 rounded-2xl">
            <tr>
              <th className="px-6 py-3 text-left text-gray-500 font-medium text-sm rounded-l-2xl">
                Quiz Name
              </th>
              <th className="px-6 py-3 text-left text-gray-500 font-medium text-sm">
                Questions
              </th>

              <th className="px-6 py-3 text-left text-gray-500 font-medium text-sm">
                Attempts
              </th>
              <th className="px-6 py-3 text-left text-gray-500 font-medium text-sm">
                Date
              </th>

              <th className="px-6 py-3 text-left text-gray-500 font-medium text-sm rounded-r-2xl">
                Action
              </th>
            </tr>
          </thead>
          <tbody>{rows}</tbody>
        </Table>
      </div>

      <Group position="apart" mt="md">
        <Pagination
          total={totalPages}
          page={activePage}
          onChange={handlePageChange}
          withEdges
          radius="md"
          styles={(theme) => ({
            item: {
              borderRadius: theme.radius.xl,
              "&[data-active]": {
                backgroundColor: theme.colors.violet[6],
                color: theme.white,
              },
            },
          })}
          nextIcon={IconChevronRight}
          previousIcon={IconChevronLeft}
          firstIcon={IconChevronsLeft}
          lastIcon={IconChevronsRight}
        />
      </Group>
    </div>
  );
}
