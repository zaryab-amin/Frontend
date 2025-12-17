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

const mockCourses = [
  // {
  //   _id: "1",
  //   icon: "https://via.placeholder.com/40", // Placeholder icon URL
  //   title: "Certified ISO 27001",
  //   category: "Development",
  //   price: "$25",
  //   issueDate: "Aug 09, 2024",
  //   active: false,
  //   difficultyLevel: "Advanced",
  //   lectures: [
  //     { lectureId: "1", title: "Introduction to ISO 27001" },
  //     { lectureId: "2", title: "Risk Management" },
  //     { lectureId: "3", title: "Information Security Policies" },
  //     { lectureId: "4", title: "Implementing Controls" },
  //     { lectureId: "5", title: "Audit and Certification" },
  //   ],
  // },
  // {
  //   _id: "2",
  //   icon: "https://via.placeholder.com/40",
  //   title: "Advanced Design",
  //   category: "UI/UX Design",
  //   price: "Free",
  //   issueDate: "Sep 12, 2024",
  //   active: true,
  //   difficultyLevel: "Intermediate",
  //   lectures: [
  //     { lectureId: "1", title: "Design Principles" },
  //     { lectureId: "2", title: "User Experience" },
  //     { lectureId: "3", title: "UI Components" },
  //     { lectureId: "4", title: "Prototyping" },
  //     { lectureId: "5", title: "User Testing" },
  //   ],
  // },
  // {
  //   _id: "3",
  //   icon: "https://via.placeholder.com/40",
  //   title: "Internal Audit",
  //   category: "Security",
  //   price: "$256",
  //   issueDate: "Aug 09, 2024",
  //   active: false,
  //   difficultyLevel: "Beginner",
  //   lectures: [
  //     { lectureId: "1", title: "Introduction to Auditing" },
  //     { lectureId: "2", title: "Audit Planning" },
  //     { lectureId: "3", title: "Executing Audit" },
  //     { lectureId: "4", title: "Audit Reporting" },
  //     { lectureId: "5", title: "Follow-Up and Closure" },
  //   ],
  // },
  // {
  //   _id: "4",
  //   icon: "https://via.placeholder.com/40",
  //   title: "Ethical Hacking",
  //   category: "Cybersecurity",
  //   price: "$300",
  //   issueDate: "Sep 20, 2024",
  //   active: true,
  //   difficultyLevel: "Advanced",
  //   lectures: [
  //     { lectureId: "1", title: "Introduction to Ethical Hacking" },
  //     { lectureId: "2", title: "Reconnaissance" },
  //     { lectureId: "3", title: "Scanning and Enumeration" },
  //     { lectureId: "4", title: "Vulnerability Assessment" },
  //     { lectureId: "5", title: "Penetration Testing" },
  //   ],
  // },
  // {
  //   _id: "5",
  //   icon: "https://via.placeholder.com/40",
  //   title: "Project Management",
  //   category: "Management",
  //   price: "$120",
  //   issueDate: "Oct 01, 2024",
  //   active: true,
  //   difficultyLevel: "Intermediate",
  //   lectures: [
  //     { lectureId: "1", title: "Project Initiation" },
  //     { lectureId: "2", title: "Project Planning" },
  //     { lectureId: "3", title: "Project Execution" },
  //     { lectureId: "4", title: "Monitoring and Controlling" },
  //     { lectureId: "5", title: "Project Closure" },
  //   ],
  // },
  // {
  //   _id: "6",
  //   icon: "https://via.placeholder.com/40",
  //   title: "Business Analysis",
  //   category: "Business",
  //   price: "$150",
  //   issueDate: "Nov 15, 2024",
  //   active: false,
  //   difficultyLevel: "Beginner",
  //   lectures: [
  //     { lectureId: "1", title: "Introduction to Business Analysis" },
  //     { lectureId: "2", title: "Requirement Gathering" },
  //     { lectureId: "3", title: "Process Analysis" },
  //     { lectureId: "4", title: "Solution Design" },
  //     { lectureId: "5", title: "Implementation and Review" },
  //   ],
  // },
];

export default function CourseTable({
  data = mockCourses, // Use mock data as default
  onSearchChange,
  showSearch = true,
  showPagination = true,
  columns = ["title", "category", "price", "date", "active", "actions"],
}) {
  const [activePage, setActivePage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(5); // Default items per page
  const [courseData, setCourseData] = useState(data); // State to hold active state updates

  const navigate = useNavigate();

  const totalPages = Math.ceil(courseData.length / itemsPerPage);

  // Handler for pagination change
  const handlePageChange = (page) => {
    setActivePage(page);
  };

  // Handler to toggle active state of a course
  const handleActiveToggle = (courseId) => {
    setCourseData((prevData) =>
      prevData.map((course) =>
        course._id === courseId ? { ...course, active: !course.active } : course
      )
    );
  };

  const paginatedData = courseData.slice(
    (activePage - 1) * itemsPerPage,
    activePage * itemsPerPage
  );

  const rows = paginatedData.map((course, index) => (
    <>
      <tr
        key={course._id}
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
                  {course.title}
                </Text>
                <Text className="text-textColor text-xs">
                  {course.difficultyLevel} • {course?.lectures?.length} lectures
                </Text>
              </div>
            </Group>
          </td>
        )}
        {columns.includes("category") && (
          <td className="py-4 px-6">
            <Badge
              size="lg"
              color={"#427A8A"}
              variant="light"
              className="text-[15px] capitalize font-semibold"
            >
              {course.category}
            </Badge>
          </td>
        )}
        {columns.includes("price") && (
          <td className="py-4 px-6">
            <Group gap={4}>
              <Image src={IconWallet} />
              <Text className="text-[#747474] text-[15px] font-medium">
                {course.price}
              </Text>
            </Group>
          </td>
        )}
        {columns.includes("date") && (
          <td className="py-4 px-6">
            <Group gap={4}>
              <Image src={IconCalendar} />
              <Text className="text-[#747474] text-[15px] font-medium">
                {course.issueDate}
              </Text>
            </Group>
          </td>
        )}
        {columns.includes("active") && (
          <td className="py-4 px-6">
            <Switch
              checked={course.active}
              onChange={() => handleActiveToggle(course._id)} // Toggle active state on change
            />
          </td>
        )}
        {columns.includes("actions") && (
          <td className="py-4 px-6">
            <Group>
              <Button
                variant="subtle"
                color="gray"
                px={0}
                onClick={() => console.log(`Edit Course: ${course.title}`)}
              >
                <Image src={IconEditContent} />
              </Button>
              <Button
                variant="subtle"
                color="red"
                px={0}
                onClick={() => console.log(`Delete Course: ${course.title}`)}
              >
                <Image src={IconEye} />
              </Button>
              <Button
                variant="subtle"
                color="red"
                px={0}
                onClick={() => console.log(`Delete Course: ${course.title}`)}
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
                  Course Name
                </th>
              )}
              {columns.includes("category") && (
                <th className="px-6 py-3 text-left text-[#747474] font-medium text-sm">
                  Category
                </th>
              )}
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
                <th className="px-6 py-3 text-left text-gray-500 font-medium text-sm rounded-r-2xl">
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
            <Text size="sm" ml="xs" className="text-gray-300">
              Page
            </Text>
            <Select
              value={activePage.toString()}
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
