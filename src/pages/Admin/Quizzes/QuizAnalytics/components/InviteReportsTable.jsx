// src/components/Tables/InviteReportsTable.jsx
import {
  Table,
  Avatar,
  Group,
  Text,
  Badge,
  Pagination,
  Select,
} from "@mantine/core";
import {
  IconCalendar,
  IconChevronLeft,
  IconChevronRight,
  IconChevronsLeft,
  IconChevronsRight,
  IconCircleCheck,
  IconCircleX,
} from "@tabler/icons-react";
import { useState } from "react";
import SearchInput from "../../../../../components/CustomSearchField";

const mockData = [
  {
    id: 1,
    name: "David Miller",
    email: "david@email.com",
    avatar: "https://example.com/avatar1.jpg",
    invitedBy: {
      name: "John Wallace",
      email: "john@email.com",
      avatar: "https://example.com/avatar2.jpg",
    },
    invitedAt: "Aug 09, 2024",
    status: "Submitted",
  },
  {
    id: 2,
    name: "John Wallace",
    email: "john@email.com",
    avatar: "https://example.com/avatar2.jpg",
    invitedBy: {
      name: "Robert William",
      email: "robert@email.com",
      avatar: "https://example.com/avatar3.jpg",
    },
    invitedAt: "Aug 09, 2024",
    status: "Pending",
  },
  {
    id: 3,
    name: "Robert William",
    email: "robert@email.com",
    avatar: "https://example.com/avatar3.jpg",
    invitedBy: {
      name: "John Wallace",
      email: "john@email.com",
      avatar: "https://example.com/avatar2.jpg",
    },
    invitedAt: "Aug 09, 2024",
    status: "Submitted",
  },
];

const StatusBadge = ({ status }) => {
  const isSubmitted = status === "Submitted";
  return (
    <Badge
      leftSection={
        isSubmitted ? (
          <IconCircleCheck size={14} className="stroke-[#1F9254]" />
        ) : (
          <IconCircleX size={14} className="stroke-[#F04438]" />
        )
      }
      variant="light"
      color={isSubmitted ? "teal" : "red"}
      styles={(theme) => ({
        root: {
          backgroundColor: isSubmitted ? "#E7F6EC" : "#FFE7E7",
          color: isSubmitted ? "#1F9254" : "#F04438",
          paddingLeft: theme.spacing.sm,
          paddingRight: theme.spacing.sm,
          height: 24,
        },
        inner: {
          fontSize: "13px",
          fontWeight: 500,
        },
      })}
    >
      {status}
    </Badge>
  );
};

export default function InviteReportsTable({
  data,
  onSearchChange,
  showSearch = true,
  showPagination = true,
}) {
  const [activePage, setActivePage] = useState(1);
  const itemsPerPage = 5;
  const totalPages = Math.ceil(mockData.length / itemsPerPage);

  const paginatedData = mockData.slice(
    (activePage - 1) * itemsPerPage,
    activePage * itemsPerPage
  );

  const rows = paginatedData.map((item, index) => (
    <>
      <tr
        key={item.id}
        className="border-b-[1px] border-gray-200 last:border-none"
      >
        {/* Name Column */}
        <td className="py-4 px-6">
          <Group>
            <Avatar src={item.avatar} radius="xl" size={40} />
            <div>
              <Text
                weight={800}
                className="text-[15px] font-[600] text-darkText"
              >
                {item.name}
              </Text>
              <Text size="xs" className="text-textColor">
                {item.email}
              </Text>
            </div>
          </Group>
        </td>

        {/* Invited By Column */}
        <td className="py-4 px-6">
          <Group>
            <Avatar src={item.invitedBy.avatar} radius="xl" size={40} />
            <div>
              <Text
                weight={800}
                className="text-[15px] font-[600] text-darkText"
              >
                {item.invitedBy.name}
              </Text>
              <Text size="xs" className="text-textColor">
                {item.invitedBy.email}
              </Text>
            </div>
          </Group>
        </td>

        {/* Invited At Column */}
        <td className="py-4 px-6">
          <Group spacing={6}>
            <IconCalendar size={16} className="text-textColor" />
            <Text size="sm" className="text-textColor">
              {item.invitedAt}
            </Text>
          </Group>
        </td>

        {/* Status Column */}
        <td className="py-4 px-6">
          <StatusBadge status={item.status} />
        </td>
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
              <th className="px-6 py-3 text-left text-gray-500 font-medium text-sm rounded-l-2xl">
                Name
              </th>
              <th className="px-6 py-3 text-left text-gray-500 font-medium text-sm">
                Invited By
              </th>
              <th className="px-6 py-3 text-left text-gray-500 font-medium text-sm">
                Invited At
              </th>
              <th className="px-6 py-3 text-left text-gray-500 font-medium text-sm rounded-r-2xl">
                Submission Status
              </th>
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
