import React, { useState } from "react";
import {
  Table,
  Progress,
  Avatar,
  Group,
  Text,
  ActionIcon,
  Badge,
  Select,
  Pagination,
  SegmentedControl,
  Box,
  ScrollArea,
  Image,
  Divider,
} from "@mantine/core";
import {
  IconTrash,
  IconEye,
  IconCalendar,
  IconFileDollar,
  IconCheck,
  IconHourglass,
  IconCalendarMonth,
} from "@tabler/icons-react";
import CustomSegmentedControl from "../CustomSegmentedControl";

const courses = [
  {
    id: 1,
    name: "Certified ISO 27001",
    level: "Advanced",
    lectures: "10/12 lectures",
    progress: 30,
    status: "In Progress",
    date: "Aug 09, 2024",
    price: "$25",
    icon: "/path/to/icon1.png",
  },
  {
    id: 2,
    name: "Advance Design",
    level: "Intermediate",
    lectures: "100/124 lectures",
    progress: 70,
    status: "In Progress",
    date: "Aug 09, 2024",
    price: "Free",
    icon: "/path/to/icon2.png",
  },
  {
    id: 3,
    name: "Internal Audit",
    level: "Beginner",
    lectures: "50/72 lectures",
    progress: 100,
    status: "Completed",
    date: "Aug 09, 2024",
    price: "$50",
    icon: "/path/to/icon3.png",
  },
  // Add more courses as needed
];

export default function CourseTable() {
  const [activeTab, setActiveTab] = useState("all");

  const filteredCourses = courses.filter((course) => {
    if (activeTab === "all") return true;
    if (activeTab === "in-progress") return course.status === "In Progress";
    if (activeTab === "completed") return course.status === "Completed";
    return true;
  });

  function getProgressColor(progress) {
    if (progress < 30) return "red";
    if (progress < 60) return "yellow";
    if (progress < 100) return "teal";
    return "green";
  }

  const rows = filteredCourses.map((course) => (
    <tr
      key={course.id}
      style={{ borderSpacing: "0 10px", borderRadius: "16px" }}
    >
      {/* Course Name with Avatar */}
      <td style={{ padding: "1rem 1rem" }}>
        <Group spacing="sm">
          <Image
            src={course.icon}
            style={{
              width: "2.5rem",
              height: "2.5rem",
            }}
          />
          <div>
            <Text
              fw={500}
              style={{
                fontSize: "15px",
              }}
            >
              {course.name}
            </Text>
            <Text fz="xs" color="dimmed">
              {course.level} • {course.lectures?.length}
            </Text>
          </div>
        </Group>
      </td>

      {/* Progress */}
      <td
        style={{
          padding: "1rem 1rem",
        }}
      >
        <Group>
          <Progress
            value={course.progress}
            size="md"
            color={getProgressColor(course.progress)}
            className="w-40"
          />
          <Text size="sm" weight={500}>
            {course.progress}%
          </Text>
        </Group>
      </td>

      {/* Status */}
      <td className="py-1 px-4">
        <Badge
          size="lg"
          color="gray"
          variant="outline"
          leftSection={
            course.status === "Completed" ? (
              <IconCheck size={16} color="green" />
            ) : (
              <IconHourglass size={16} color="orange" />
            )
          }
          style={{
            display: "flex",
            alignItems: "center",
            borderRadius: "0.375rem",
            padding: "0.25rem 0.75rem",
            border: "1px solid #e5e7eb",
          }}
        >
          {course.status}
        </Badge>
      </td>

      {/* Start Date */}
      <td>
        <Group spacing="xs" noWrap>
          <IconCalendarMonth
            stroke={2}
            sx={(theme) => ({
              color: theme.colors.primary[6], // Using the primary color's 6th shade from the theme
            })}
          />
          <Text>{course.date}</Text>
        </Group>
      </td>

      {/* Price */}
      <td>
        <Group spacing="xs" noWrap>
          <IconFileDollar size={18} />
          <Text>{course.price}</Text>
        </Group>
      </td>

      {/* Actions */}
      <td>
        <Group spacing={0} position="right">
          <ActionIcon color="teal">
            <IconEye size={18} />
          </ActionIcon>
          <ActionIcon color="red">
            <IconTrash size={18} />
          </ActionIcon>
        </Group>
      </td>
      <Divider variant="dashed" />
    </tr>
  ));

  return (
    <Box p="md">
      {/* Header for Filter Tabs */}
      <CustomSegmentedControl
        options={[
          { label: "All", value: "all" },
          { label: "On Progress", value: "inProgress" },
          { label: "Completed", value: "completed" },
        ]}
        defaultValue="all"
        onChange={filteredCourses}
      />
      {/* Scrollable Table */}
      <ScrollArea>
        <Table highlightOnHover verticalSpacing="md">
          <thead
            style={{
              textAlign: "left",
              backgroundColor: "#ffffff",
              opacity: "70%",
            }}
          >
            <tr>
              <th
                style={{
                  padding: "1rem 0.75rem",
                  borderTopLeftRadius: "16px",
                  borderBottomLeftRadius: "16px",
                  fontWeight: 500,
                  fontSize: "14px",
                }}
              >
                Course Name
              </th>
              <th
                style={{
                  padding: "1rem 0.75rem",
                  fontWeight: 500,
                  fontSize: "14px",
                }}
              >
                Progress
              </th>
              <th
                style={{
                  padding: "1rem 0.75rem",
                  fontWeight: 500,
                  fontSize: "14px",
                }}
              >
                Status
              </th>
              <th
                style={{
                  padding: "1rem 0.75rem",
                  fontWeight: 500,
                  fontSize: "14px",
                }}
              >
                Starting Date
              </th>
              <th
                style={{
                  padding: "1rem 0.75rem",
                  fontWeight: 500,
                  fontSize: "14px",
                }}
              >
                Price
              </th>
              <th
                style={{
                  padding: "1rem 0.75rem",
                  borderTopRightRadius: "16px",
                  borderBottomRightRadius: "16px",
                  fontWeight: 500,
                  fontSize: "14px",
                }}
              >
                Action
              </th>
            </tr>
          </thead>
          <tbody>{rows}</tbody>
        </Table>
      </ScrollArea>

      {/* Pagination */}
      <Group position="apart" mt="md">
        <Select
          allowDeselect={false}
          label="Page"
          data={[
            { value: "1", label: "1" },
            { value: "2", label: "2" },
            { value: "3", label: "3" },
            { value: "10", label: "10" },
          ]}
          defaultValue="1"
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
        <Pagination total={10} color="teal" />
      </Group>
    </Box>
  );
}
