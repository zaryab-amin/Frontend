import {
  Table,
  Badge,
  Group,
  Button,
  Pagination,
  Text,
  Image,
  Select,
  TextInput,
} from "@mantine/core";
import {
  IconEye,
  IconChevronLeft,
  IconChevronRight,
  IconChevronsLeft,
  IconChevronsRight,
  IconDownload,
  IconSearch,
} from "@tabler/icons-react";
import SearchInput from "../../../../../components/CustomSearchField";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Calendar, Wallet } from "../../../../../utils/SvgIcons";
import { useQuery } from "@tanstack/react-query";
import { api } from "../../../../../config/api";
import { API_URL } from "../../../../../config";

export default function CertificateTable({
  showSearch = true,
  showPagination = true,
  columns = ["title", "category", "duration", "date", "price", "actions"],
}) {
  const [activePage, setActivePage] = useState(1);
  const [itemsPerPage] = useState(5);
  const [searchQuery, setSearchQuery] = useState("");

  const navigate = useNavigate();

  const handleSearchChange = (e) => {
    setSearchQuery(e.target.value);
    setActivePage(1);
  };

  const { data: certificates = [] } = useQuery({
    queryKey: ["userCertificates", searchQuery],
    queryFn: async () => {
      try {
        const res = await api.get(
          `${API_URL}/certificate${searchQuery ? `?search=${searchQuery}` : ""}`
        );
        return res?.data?.data;
      } catch (error) {
        console.error("Error fetching certificates:", error);
        return [];
      }
    },
    refetchOnWindowFocus: false,
  });

  const totalPages = Math.ceil(certificates.length / itemsPerPage);

  const handlePageChange = (page) => {
    setActivePage(page);
  };

  const navigateToCertificate = (certificate) => {
    navigate(`/certificate/${certificate?._id}`);
  };

  const paginatedData = certificates.slice(
    (activePage - 1) * itemsPerPage,
    activePage * itemsPerPage
  );

  const rows = paginatedData.map((certificate, index) => (
    <>
      <tr
        key={index}
        className="border-b-[1px] border-[#4b4b4b] last:border-none hover:bg-[#3a3a3a]"
      >
        {columns.includes("title") && (
          <td className="px-6 py-4">
            <Group>
              <div>
                <Text weight={800} className="text-[15px] font-[600] text-white">
                  {certificate?.title}
                </Text>
                <Text size="xs" className="text-gray-400">
                  {certificate.level} •{" "}
                  {certificate?.category === "Course"
                    ? `${certificate?.lectures} lectures`
                    : `${certificate?.questions} question`}
                </Text>
              </div>
            </Group>
          </td>
        )}
        {columns.includes("category") && (
          <td className="px-6 py-4">
            <Badge size="lg" className="!text-[var(--primaryBlue)]" variant="light">
              {certificate?.category}
            </Badge>
          </td>
        )}
        {columns.includes("date") && (
          <td className="px-6 py-4">
            <Group spacing={6}>
              <Calendar />
              <Text size="sm" className="text-gray-400">
                {certificate.issueDate}
              </Text>
            </Group>
          </td>
        )}
        {columns.includes("price") && (
          <td className="px-6 py-4">
            <Group spacing={6}>
              <Wallet />
              <Text size="sm" weight={500} className="text-gray-400">
                {certificate.price}
              </Text>
            </Group>
          </td>
        )}
        {columns.includes("actions") && (
          <td className="px-6 py-4">
            <Group spacing={6}>
              <Button
                variant="subtle"
                color="gray"
                onClick={() => navigateToCertificate(certificate)}
              >
                <IconEye size={20} color="#437A8A" />
              </Button>
            </Group>
          </td>
        )}
      </tr>
      {index < certificates?.length - 1 && (
        <tr>
          <td colSpan="6">
            <div className="border-t border-dashed border-[#4b4b4b]" />
          </td>
        </tr>
      )}
    </>
  ));

  return (
    <div className="rounded-2xl p-1 lg:p-4 bg-[var(--bgGrey)]">
      <Group position="apart" mb="md" className="flex justify-between">
        <div className="flex flex-col lg:flex-row space-y-2 lg:space-x-8">
          <h1 className="text-white text-[20px] font-bold mt-2">
            Your Certificates
          </h1>
        </div>
        {showSearch && (
          <TextInput
            placeholder="Search..."
            onChange={handleSearchChange}
            value={searchQuery}
            leftSection={<IconSearch size={18} color="#d1d5db" />}
            radius="xl"
            size="sm"
            h={40}
            className="border-[1px] border-[#4b4b4b] rounded-2xl"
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
          <thead className="bg-[#3a3a3a] rounded-2xl">
            <tr>
              {columns.includes("title") && (
                <th className="px-6 py-3 text-left text-gray-300 font-medium text-sm rounded-l-2xl">
                  Name
                </th>
              )}
              {columns.includes("category") && (
                <th className="px-6 py-3 text-left text-gray-300 font-medium text-sm">
                  Category
                </th>
              )}
              {columns.includes("date") && (
                <th className="px-6 py-3 text-left text-gray-300 font-medium text-sm">
                  Issue Date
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

      {showPagination && (
        <Group
          position="apart"
          mt="md"
          className="flex justify-between items-center"
        >
          <div className="flex items-center">
            <Text size="sm" mr="xs" className="text-gray-300">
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
            <Text size="sm" ml="xs" className="text-gray-300">
              of {totalPages}
            </Text>
          </div>

          <Pagination
            total={totalPages}
            page={activePage}
            onChange={handlePageChange}
            withEdges
            radius="md"
            className="flex justify-center items-center"
          />
        </Group>
      )}
    </div>
  );
}