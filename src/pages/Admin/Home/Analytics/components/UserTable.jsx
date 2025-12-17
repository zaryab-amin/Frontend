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
import SearchInput from "../../../../../components/CustomSearchField";
import { useEffect, useState } from "react";
import IconEditContent from "../../../../../assets/assets/IconEditContent.svg";
import IconDelete from "../../../../../assets/assets/IconDelete.svg";
import IconWallet from "../../../../../assets/assets/IconWallet.svg";
import IconCourses from "../../../../../assets/assets/IconCourses.svg";
import IconQuizzes from "../../../../../assets/assets/IconQuizzes.svg";
import { useMutation } from "@tanstack/react-query";
import { api } from "../../../../../config/api";
import { API_URL } from "../../../../../config";
import {
  showErrorNotification,
  showSuccessNotification,
} from "../../../../../components/CustomToast";
import DeleteConfirmationModal from "../../../Quizzes/components/DeleteModal";

export default function UserTable({
  data,
  onSearchChange,
  showSearch = true,
  showPagination = true,
  limit = 10,
  onLimitChange,
  setEditUserData,
  columns = [
    "name",
    "coursesPurchased",
    "quizzesPurchased",
    "amountSpent",
    "active",
    "actions",
  ],
  onDataUpdate,
  activePage = 1,
  setActivePage,
  metaData,
  isLoading,
}) {
  const [userData, setUserData] = useState([]);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [selectUser, setSelectUser] = useState(null);

  useEffect(() => {
    setUserData(data || []);
  }, [data]);

  const openDeleteModal = () => setIsDeleteModalOpen(true);
  const closeDeleteModal = () => setIsDeleteModalOpen(false);

  const { mutateAsync: toggleActiveStatus } = useMutation({
    mutationKey: ["toggleActiveStatus"],
    mutationFn: async (values) => {
      const res = await api.put(
        `${API_URL}/users/${values.id}/toggleActiveStatus`,
        values.payload
      );
      return res.data;
    },
    onSuccess: () => {
      showSuccessNotification("User updated successfully");
    },
    onError: (error) => {
      showErrorNotification(
        error?.response?.data?.message || "Failed to update user"
      );
    },
  });

  const { mutateAsync: deleteUser, isDeleteLoading } = useMutation({
    mutationKey: ["deleteUser"],
    mutationFn: async (values) => {
      const res = await api.delete(`${API_URL}/users/${values.id}`);
      return res.data;
    },
    onSuccess: () => {
      showSuccessNotification("User deleted successfully");
    },
    onError: (error) => {
      showErrorNotification(
        error?.response?.data?.message || "Failed to delete user"
      );
    },
  });

  const totalPages = Math.ceil(metaData?.total / (metaData?.perPage || 10));

  const handlePageChange = (page) => {
    setActivePage(page);
  };

  const handleActiveToggle = async (userId, isActivated) => {
    await toggleActiveStatus({ id: userId, payload: { isActivated } });
    if (onDataUpdate) {
      onDataUpdate();
    }
  };

  const handleDeleteUser = async () => {
    await deleteUser({ id: selectUser });
    if (onDataUpdate) {
      onDataUpdate();
    }
    closeDeleteModal();
  };

  const recordsPerPageOptions = [
    { value: "10", label: "10 / page" },
    { value: "20", label: "20 / page" },
    { value: "30", label: "30 / page" },
    { value: "50", label: "50 / page" },
    { value: "100", label: "100 / page" },
  ];

  const rows = userData?.length ? (
    userData?.map((user, index) => (
      <>
        <Table.Tr
          key={user._id}
          className="border-b-[1px] border-[#4b4b4b] last:border-none hover:bg-[#3a3a3a]"
        >
          {columns.includes("name") && (
            <Table.Td>
              <Group>
                <Avatar src={user.avatar} alt={user.name} size="lg" />
                <div>
                  <Text className="text-[15px] font-semibold text-white">
                    {user.name}
                  </Text>
                  <Text className="text-gray-300 text-xs">{user.email}</Text>
                </div>
              </Group>
            </Table.Td>
          )}
          {columns.includes("coursesPurchased") && (
            <Table.Td>
              <Group justify="center" gap={4}>
                <Image src={IconCourses} style={{ filter: "brightness(1.2)" }} />
                <Text className="text-gray-400 text-[15px] font-medium">
                  {user.coursesPurchased}
                </Text>
              </Group>
            </Table.Td>
          )}
          {columns.includes("quizzesPurchased") && (
            <Table.Td>
              <Group justify="center" gap={4}>
                <Image src={IconQuizzes} style={{ filter: "brightness(1.2)" }} />
                <Text className="text-gray-400 text-[15px] font-medium">
                  {user.quizzesPurchased}
                </Text>
              </Group>
            </Table.Td>
          )}
          {columns.includes("amountSpent") && (
            <Table.Td>
              <Group gap={4}>
                <Image src={IconWallet} style={{ filter: "brightness(1.2)" }} />
                <Text className="text-gray-400 text-[15px] font-medium">
                  ${user?.totalSpent}
                </Text>
              </Group>
            </Table.Td>
          )}
          {columns.includes("active") && (
            <Table.Td>
              <Switch
                checked={user.isActivated}
                onChange={() =>
                  handleActiveToggle(user?._id, !user?.isActivated)
                }
                color="#427A8A"
              />
            </Table.Td>
          )}
          {columns.includes("actions") && (
            <Table.Td>
              <Group spacing={6}>
                <Button
                  variant="subtle"
                  color="gray"
                  onClick={() => setEditUserData(user)}
                >
                  <Image src={IconEditContent} style={{ filter: "brightness(1.2)" }} />
                </Button>
                <Button
                  variant="subtle"
                  color="red"
                  onClick={() => {
                    setSelectUser(user?._id);
                    openDeleteModal();
                  }}
                >
                  <Image src={IconDelete} style={{ filter: "brightness(1.2)" }} />
                </Button>
              </Group>
            </Table.Td>
          )}
        </Table.Tr>
        {index < userData?.length - 1 && (
          <Table.Tr>
            <td colSpan="6">
              <div className="border-t border-dashed border-[#4b4b4b]" />
            </td>
          </Table.Tr>
        )}
      </>
    ))
  ) : (
    <Table.Tr className="border-b-[1px] border-[#4b4b4b] last:border-none hover:bg-[#3a3a3a]">
      <Table.Td colSpan={columns.length} className="text-center">
        <Text color="white">No users found</Text>
      </Table.Td>
    </Table.Tr>
  );

  return (
    <div className="rounded-2xl p-1 lg:p-4 bg-[var(--bgGrey">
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
                  <Table.Th className="text-left text-gray-300 font-medium text-sm rounded-l-2xl">
                    Name
                  </Table.Th>
                )}
                {columns.includes("coursesPurchased") && (
                  <Table.Th className="text-center text-gray-300 font-medium text-sm">
                    Courses Purchased
                  </Table.Th>
                )}
                {columns.includes("quizzesPurchased") && (
                  <Table.Th className="text-center text-gray-300 font-medium text-sm">
                    Quizzes Purchased
                  </Table.Th>
                )}
                {columns.includes("amountSpent") && (
                  <Table.Th className="text-left text-gray-300 font-medium text-sm">
                    Amount Spent
                  </Table.Th>
                )}
                {columns.includes("active") && (
                  <Table.Th className="text-left text-gray-300 font-medium text-sm">
                    Active
                  </Table.Th>
                )}
                {columns.includes("actions") && (
                  <Table.Th className="text-left text-gray-300 font-medium text-sm rounded-r-2xl">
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
            <Text size="sm" mr="xs" className="text-gray-300">
              of {totalPages}
            </Text>
            <Select
              value={limit.toString()}
              onChange={(value) => onLimitChange(Number(value))}
              data={recordsPerPageOptions}
              className="w-[100px] mx-2"
              styles={{ input: { backgroundColor: "#3a3a3a", color: "#d1d5db" } }}
            />
            <Text size="sm" ml="xs" className="text-gray-300">
              Total records: {metaData?.total || 0}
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
                backgroundColor: "#3a3a3a",
                color: "#d1d5db",
                "&[data-active]": {
                  backgroundColor: "#427A8A",
                  color: theme.white,
                },
              },
            })}
          />
        </Group>
      )}

      <DeleteConfirmationModal
        isOpen={isDeleteModalOpen}
        onClose={closeDeleteModal}
        onConfirm={handleDeleteUser}
        isLoading={isDeleteLoading}
        darkMode={true}
      />
    </div>
  );
}