import {
  Table,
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
} from "@tabler/icons-react";
import SearchInput from "../../../../../components/CustomSearchField";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { getRandomPlaceholderImage } from "../../../../../utils/randomPlaceholderImage";
import IconEditContent from "../../../../../assets/assets/IconEditContent.svg";
import IconEye from "../../../../../assets/assets/IconEye.svg";
import IconDelete from "../../../../../assets/assets/IconDelete.svg";
import IconWallet from "../../../../../assets/assets/IconWallet.svg";
import IconCalendar from "../../../../../assets/assets/IconCalendar.svg";

// Updated mock data to include quiz-specific fields
const mockQuizzes = [
  // {
  //   _id: "1",
  //   icon: "https://via.placeholder.com/40", // Placeholder icon URL
  //   title: "Certified ISO 27001",
  //   category: "Development",
  //   price: "$25",
  //   issueDate: "Aug 09, 2024",
  //   active: false,
  //   questions: 80,
  //   avgTime: "30 mins",
  //   attemptsAllowed: 2,
  // },
  // {
  //   _id: "2",
  //   icon: "https://via.placeholder.com/40",
  //   title: "Advanced Design",
  //   category: "UI/UX Design",
  //   price: "Free",
  //   issueDate: "Sep 12, 2024",
  //   active: true,
  //   questions: 50,
  //   avgTime: "25 mins",
  //   attemptsAllowed: 1,
  // },
  // {
  //   _id: "3",
  //   icon: "https://via.placeholder.com/40",
  //   title: "Internal Audit",
  //   category: "Security",
  //   price: "$256",
  //   issueDate: "Aug 09, 2024",
  //   active: false,
  //   questions: 15,
  //   avgTime: "15 mins",
  //   attemptsAllowed: 2,
  // },
];

export default function QuizTable({
  data = mockQuizzes, // Use mock quizzes as default data
  onSearchChange,
  showSearch = true,
  showPagination = true,
  columns = [
    "title",
    "avgTime",
    "price",
    "date",
    // "category",
    "active",
    "actions",
  ],
}) {
  const [activePage, setActivePage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(5); // Default items per page
  const [quizData, setQuizData] = useState(data); // State to hold active state updates

  const navigate = useNavigate();

  const totalPages = Math.ceil(quizData.length / itemsPerPage);

  // Handler for pagination change
  const handlePageChange = (page) => {
    setActivePage(page);
  };

  // Handler to toggle active state of a quiz
  const handleActiveToggle = (quizId) => {
    setQuizData((prevData) =>
      prevData.map((quiz) =>
        quiz._id === quizId ? { ...quiz, active: !quiz.active } : quiz
      )
    );
  };

  // Slice data for pagination
  const paginatedData = quizData.slice(
    (activePage - 1) * itemsPerPage,
    activePage * itemsPerPage
  );

  // Render rows based on the paginated data
  const rows = paginatedData.map((quiz, index) => (
    <>
      <tr
        key={quiz._id}
        className="border-b-[1px] border-gray-200 last:border-none"
      >
        {columns.includes("title") && (
          <td className="py-4 px-6">
            <Group gap={10}>
              <Image
                fallbackSrc={getRandomPlaceholderImage().image}
                className="w-10 h-10 rounded-[10px]"
              />
              <div>
                <Text className="text-[15px] font-semibold text-primaryText">
                  {quiz.title}
                </Text>
                <Text className="text-textColor text-xs">
                  {quiz.questions} Questions • {quiz.attemptsAllowed} Attempts
                  Allowed
                </Text>
              </div>
            </Group>
          </td>
        )}
        {columns.includes("avgTime") && (
          <td className="py-4 px-6">
            <Text className="text-[#747474] text-[15px] font-medium">
              {quiz.avgTime}
            </Text>
          </td>
        )}
        {/* {columns.includes("category") && (
          <td className="py-4 px-6">
            <Badge
              size="lg"
              color={"#427A8A"}
              variant="light"
              className="text-[15px] capitalize font-semibold"
            >
              {quiz.category}
            </Badge>
          </td>
        )} */}
        {columns.includes("price") && (
          <td className="py-4 px-6">
            <Group gap={4}>
              <Image src={IconWallet} />
              <Text className="text-[#747474] text-[15px] font-medium">
                {quiz.price}
              </Text>
            </Group>
          </td>
        )}
        {columns.includes("date") && (
          <td className="py-4 px-6">
            <Group gap={4}>
              <Image src={IconCalendar} />
              <Text className="text-[#747474] text-[15px] font-medium">
                {quiz.issueDate}
              </Text>
            </Group>
          </td>
        )}
        {columns.includes("active") && (
          <td className="py-4 px-6">
            <Switch
              checked={quiz.active}
              onChange={() => handleActiveToggle(quiz._id)} // Toggle active state on change
            />
          </td>
        )}
        {columns.includes("actions") && (
          <td className="py-4 px-6">
            <Group spacing={6}>
              <Button
                variant="subtle"
                color="gray"
                px={0}
                onClick={() => console.log(`Edit Quiz: ${quiz.title}`)}
              >
                <Image src={IconEditContent} />
              </Button>
              <Button
                variant="subtle"
                color="red"
                px={0}
                onClick={() => console.log(`Delete Course: ${quiz.title}`)}
              >
                <Image src={IconEye} />
              </Button>
              <Button
                variant="subtle"
                color="red"
                px={0}
                onClick={() => console.log(`Delete Quiz: ${quiz.title}`)}
              >
                <Image src={IconDelete} />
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
          <SearchInput placeholder="Search..." onChange={onSearchChange} />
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
              {columns.includes("title") && (
                <th className="px-6 py-3 text-left text-[#747474] font-medium text-sm rounded-l-2xl">
                  Quiz Name
                </th>
              )}
              {columns.includes("avgTime") && (
                <th className="px-6 py-3 text-left text-[#747474] font-medium text-sm">
                  Avg. Time Taken
                </th>
              )}
              {/* {columns.includes("category") && (
                <th className="px-6 py-3 text-left text-[#747474] font-medium text-sm">
                  Category
                </th>
              )} */}
              {columns.includes("price") && (
                <th className="px-6 py-3 text-left text-[#747474] font-medium text-sm">
                  Price
                </th>
              )}
              {columns.includes("date") && (
                <th className="px-6 py-3 text-left text-[#747474] font-medium text-sm">
                  Date
                </th>
              )}
              {columns.includes("active") && (
                <th className="px-6 py-3 text-left text-[#747474] font-medium text-sm">
                  Active
                </th>
              )}
              {columns.includes("actions") && (
                <th className="px-6 py-3 text-left text-[#747474] text-center font-medium text-sm rounded-r-2xl">
                  Action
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
            <Text size="sm" mr="xs">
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
            <Text size="sm" ml="xs">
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
      )}
    </div>
  );
}
