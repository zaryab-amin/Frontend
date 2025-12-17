import {
  Table,
  Group,
  Button,
  Pagination,
  Text,
  Avatar,
  Switch,
  Select,
  Image,
  Center,
  Loader,
} from "@mantine/core";
import {
  IconChevronLeft,
  IconChevronRight,
  IconChevronsLeft,
  IconChevronsRight,
} from "@tabler/icons-react";
import SearchInput from "../../../../components/CustomSearchField";
import { useEffect, useState } from "react";
import IconEditContent from "../../../../assets/assets/IconEditContent.svg";
import IconDelete from "../../../../assets/assets/IconDelete.svg";
import IconWallet from "../../../../assets/assets/IconWallet.svg";
import IconCourses from "../../../../assets/assets/IconCourses.svg";
import IconQuizzes from "../../../../assets/assets/IconQuizzes.svg";
import IconUsers from "../../../../assets/assets/IconUsers.svg";
import { useMutation } from "@tanstack/react-query";
import { api } from "../../../../config/api";
import { API_URL } from "../../../../config";
import { showErrorNotification, showSuccessNotification } from "../../../../components/CustomToast";

const OrganizationsTable = ({
  data,
  onSearchChange,
  showSearch = true,
  showPagination = true,
  columns = [
    "name",
    "totalCourses",
    "totalQuizzes",
    "totalUsers",
    "estimatedRevenue",
    "active",
    "actions",
  ],
  onDataUpdate,
  activePage = 1,
  setActivePage,
  metaData,
  isLoading,
}) => {
  const [organizationData, setOrganizationData] = useState([]);

  useEffect(() => {
    if (data?.length) {
      setOrganizationData(data);
    }
  }, [data]);

  const { mutateAsync: toggleActiveStatus } = useMutation({
    mutationKey: ["toggleActiveStatus"],
    mutationFn: async (values) => {
      const res = await api.put(`${API_URL}/organization/${values.id}/toggleActiveStatus`, values.payload);
      return res.data;
    },
    onSuccess: () => {
      showSuccessNotification("Organization updated successfully");
    },
    onError: (error) => {
      showErrorNotification(error?.response?.data?.message || "Failed to update organization");
    },
  });

  const totalPages = Math.ceil(metaData?.total / (metaData?.perPage || 10));

  const handlePageChange = (page) => {
    setActivePage(page);
  };

  const handleActiveToggle = async (orgId, isActive) => {
    await toggleActiveStatus({ id: orgId, payload: { isActive } });
    if (onDataUpdate) {
      onDataUpdate();
    }
  };

  const rows = organizationData?.map((organization, index) => (
    <>
      <Table.Tr
        key={organization._id}
        className="border-b-[1px] border-[#4b4b4b] last:border-none hover:bg-[#3a3a3a]"
      >
        {columns.includes("name") && (
          <Table.Td className="py-4 px-6">
            <Group>
              <Avatar src={organization?.organizationLogo} alt={organization?.name} size="lg" />
              <div>
                <Text className="text-[15px] font-semibold text-white">
                  {organization?.name}
                </Text>
              </div>
            </Group>
          </Table.Td>
        )}
        {columns.includes("totalCourses") && (
          <Table.Td className="py-4">
            <Group justify="center" gap={4}>
              <Image src={IconCourses} style={{ filter: "brightness(1.2)" }} />
              <Text className="text-gray-400 text-[15px] font-medium">
                {organization?.totalCourses}
              </Text>
            </Group>
          </Table.Td>
        )}
        {columns.includes("totalQuizzes") && (
          <Table.Td className="py-4">
            <Group justify="center" gap={4}>
              <Image src={IconQuizzes} style={{ filter: "brightness(1.2)" }} />
              <Text className="text-gray-400 text-[15px] font-medium">
                {organization?.totalQuizzes}
              </Text>
            </Group>
          </Table.Td>
        )}
        {columns.includes("totalUsers") && (
          <Table.Td className="py-4">
            <Group justify="center" gap={4}>
              <Image src={IconUsers} style={{ filter: "brightness(1.2)" }} />
              <Text className="text-gray-400 text-[15px] font-medium">
                {organization?.totalUsers}
              </Text>
            </Group>
          </Table.Td>
        )}
        {columns.includes("estimatedRevenue") && (
          <Table.Td className="py-4 px-6">
            <Group gap={4}>
              <Image src={IconWallet} style={{ filter: "brightness(1.2)" }} />
              <Text className="text-gray-400 text-[15px] font-medium">
                ${organization?.estimatedRevenue}
              </Text>
            </Group>
          </Table.Td>
        )}
        {columns.includes("active") && (
          <Table.Td className="py-4 px-6">
            <Switch
              checked={organization?.isActive}
              onChange={() => handleActiveToggle(organization?._id, !organization?.isActive)}
              color="#427A8A"
            />
          </Table.Td>
        )}
        {columns.includes("actions") && (
          <Table.Td className="py-4 px-6">
            <Group spacing={6}>
              <Button
                variant="subtle"
                color="gray"
                px={0}
              >
                <Image src={IconEditContent} style={{ filter: "brightness(1.2)" }} />
              </Button>
              <Button
                variant="subtle"
                color="red"
                px={0}
              >
                <Image src={IconDelete} style={{ filter: "brightness(1.2)" }} />
              </Button>
            </Group>
          </Table.Td>
        )}
      </Table.Tr>
      {index < organizationData?.length - 1 && (
        <Table.Tr>
          <td colSpan="6">
            <div className="border-t border-dashed border-[#4b4b4b]" />
          </td>
        </Table.Tr>
      )}
    </>
  ));

  return (
    <div className="rounded-2xl p-1 lg:p-4 bg-[var(--bgGrey)]">
      <Group position="apart" mb="md" className="flex justify-between">
        {showSearch && (
          <SearchInput placeholder="Search..." onChange={onSearchChange} darkMode={true} />
        )}
      </Group>

      <div className="overflow-auto w-full custom-scrollbar">
        {isLoading ? (
          <Center style={{ height: "100vh", backgroundColor: "#1A1A1B" }}>
            <Loader color="#d1d5db" />
          </Center>
        ) : (
          <Table
            verticalSpacing="sm"
            highlightOnHover
            className="border-separate w-full"
            style={{ borderCollapse: "separate", borderSpacing: "0 10px" }}
          >
            <Table.Thead className="bg-[#3a3a3a] rounded-2xl">
              <Table.Tr>
                {columns.includes("name") && (
                  <Table.Th className="px-6 py-3 text-left text-gray-300 font-medium text-sm rounded-l-2xl">
                    Organization Name
                  </Table.Th>
                )}
                {columns.includes("totalCourses") && (
                  <Table.Th className="px-6 py-3 text-center text-gray-300 font-medium text-sm">
                    Courses Purchased
                  </Table.Th>
                )}
                {columns.includes("totalQuizzes") && (
                  <Table.Th className="px-6 py-3 text-center text-gray-300 font-medium text-sm">
                    Quizzes Purchased
                  </Table.Th>
                )}
                {columns.includes("totalUsers") && (
                  <Table.Th className="px-6 py-3 text-left text-gray-300 font-medium text-sm">
                    Total Users
                  </Table.Th>
                )}
                {columns.includes("estimatedRevenue") && (
                  <Table.Th className="px-6 py-3 text-left text-gray-300 font-medium text-sm">
                    Estimated Revenue
                  </Table.Th>
                )}
                {columns.includes("active") && (
                  <Table.Th className="px-6 py-3 text-left text-gray-300 font-medium text-sm">
                    Active
                  </Table.Th>
                )}
                {columns.includes("actions") && (
                  <Table.Th className="px-6 py-3 text-left text-gray-300 font-medium text-sm rounded-r-2xl">
                    Action
                  </Table.Th>
                )}
              </Table.Tr>
            </Table.Thead>
            <Table.Tbody>{rows}</Table.Tbody>
          </Table>
        )}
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
            />
        </Group>
      )}
    </div>
  );
};

export default OrganizationsTable;
