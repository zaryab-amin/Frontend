import { Box, Button, Card, Group, Text } from "@mantine/core";
import { useEffect, useState } from "react";
import CustomSegmentedControl from "../../../components/CustomSegmentedControl";
import SearchInput from "../../../components/CustomSearchField";
import UserTable from "../Home/Analytics/components/UserTable";
import { IconPlus } from "@tabler/icons-react";
import { useQuery } from "@tanstack/react-query";
import { api } from "../../../config/api";
import { API_URL } from "../../../config";
import UserModal from "./UserModal";
import { useDisclosure } from "@mantine/hooks";

const Users = () => {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [activePage, setActivePage] = useState(1);
  const [search, setSearch] = useState("");
  const [limit, setLimit] = useState(10);

  const [userType, setUserType] = useState("");

  const [selectedCategoryForPublicUsers, setSelectedCategoryForPublicUsers] =
    useState("all");
  const [activePageForPublicUsers, setActivePageForPublicUsers] = useState(1);
  const [searchForPublicUsers, setSearchForPublicUsers] = useState("");
  const [limitForPublicUsers, setLimitForPublicUsers] = useState(10);
  const [editUserData, setEditUserData] = useState({});

  const [openedUserModal, { close: closeUserModal, open: openUserModal }] =
    useDisclosure(false);

  const {
    data: userData,
    isFetching: isUserFetching,
    refetch: userRefetch,
  } = useQuery({
    queryKey: ["users", selectedCategory, activePage, search, limit],
    queryFn: async () => {
      try {
        const category =
          selectedCategory === "all" ? "" : selectedCategory === "active";
        const response = await api.get(
          `${API_URL}/users/all?userType=organization&page=${activePage}&limit=${limit}&category=${category}&search=${search}`
        );
        return {
          users: response?.data?.users || [],
          meta: response?.data?.meta || {},
        };
      } catch (error) {
        console.error("Error fetching users", error);
        return {
          users: [],
          meta: {},
        };
      }
    },
    refetchOnWindowFocus: false,
  });

  // Query for public users
  const {
    data: publicUserData,
    isFetching: isPublicUserFetching,
    refetch: publicUserRefetch,
  } = useQuery({
    queryKey: [
      "public-users",
      selectedCategoryForPublicUsers,
      activePageForPublicUsers,
      searchForPublicUsers,
      limitForPublicUsers,
    ],
    queryFn: async () => {
      try {
        const category =
          selectedCategoryForPublicUsers === "all"
            ? ""
            : selectedCategoryForPublicUsers === "active";
        const response = await api.get(
          `${API_URL}/users/all?userType=non-organization&page=${activePageForPublicUsers}&limit=${limitForPublicUsers}&category=${category}&search=${searchForPublicUsers}`
        );
        return {
          users: response?.data?.users || [],
          meta: response?.data?.meta || {},
        };
      } catch (error) {
        console.error("Error fetching public users", error);
        return {
          users: [],
          meta: {},
        };
      }
    },
    refetchOnWindowFocus: false,
  });

  const handleSegmentChange = (value) => {
    setSelectedCategory(value);
    setActivePage(1); // Reset to first page when category changes
  };

  const handleSegmentChangeForPublicUsers = (value) => {
    setSelectedCategoryForPublicUsers(value);
    setActivePageForPublicUsers(1); // Reset to first page when category changes
  };

  // Add useEffect to reset page when search changes
  useEffect(() => {
    setActivePage(1);
  }, [search]);

  useEffect(() => {
    setActivePageForPublicUsers(1);
  }, [searchForPublicUsers]);

  const handleCloseModal = () => {
    setEditUserData({}); // Reset edit user data
    setUserType(""); // Reset user type
    closeUserModal();
  };

  const handleAddNewUser = (type) => {
    setEditUserData({}); // Reset any existing edit data
    setUserType(type);
    openUserModal();
  };

  const handleLimitChange = (newLimit) => {
    setLimit(newLimit);
    setActivePage(1);
  };

  const handleLimitChangeForPublicUsers = (newLimit) => {
    setLimitForPublicUsers(newLimit);
    setActivePageForPublicUsers(1);
  };

  return (
    <div className="w-full">
      <Card
        className="mt-8 bg-[var(--bgGrey)] rounded-2xl p-3"
        style={{ height: "calc(100% - 175px)" }} // Inline style for height
      >
        <div className="rounded-2xl">
          <div className="flex flex-col lg:flex-row justify-between">
            <Group
              position="apart"
              mb="md"
              className="flex justify-start lg:space-x-6"
            >
              <Text className="font-bold text-lg text-white">
                Organizational Users
              </Text>
              <div className="mt-3">
                <CustomSegmentedControl
                  options={[
                    { label: "All Users", value: "all" },
                    { label: "Active", value: "active" },
                    { label: "Inactive", value: "inactive" },
                  ]}
                  value={selectedCategory}
                  onChange={handleSegmentChange}
                />
              </div>
            </Group>
            <Box
              position="apart"
              mb="md"
              className="flex flex-col lg:flex-row justify-start lg:space-x-1 space-y-3 lg:space-y-0"
            >
              <SearchInput
                placeholder="Search..."
                value={search}
                onChange={(e) => setSearch(e.currentTarget.value)}
              />
              <Button
                leftSection={<IconPlus color="white" />}
                onClick={() => handleAddNewUser("organization")}
                className="w-full text-white transition-colors"
              >
                Add New User
              </Button>
            </Box>
          </div>
        </div>
        <UserTable
          data={userData?.users}
          showSearch={false}
          activePage={activePage}
          setActivePage={setActivePage}
          limit={limit}
          onLimitChange={handleLimitChange}
          setEditUserData={(data) => {
            setEditUserData(data);
            openUserModal();
          }}
          onDataUpdate={() => {
            userRefetch();
          }}
          metaData={userData?.meta}
          isLoading={isUserFetching}
        />
      </Card>
      <Card
        className="mt-8 bg-[var(--bgGrey)] border border-[#4b4b4b] rounded-2xl p-3"
        style={{ height: "calc(100% - 175px)" }} // Inline style for height
      >
        <div className="rounded-2xl">
          <div className="flex flex-col lg:flex-row justify-between">
            <Group
              position="apart"
              mb="md"
              className="flex justify-start lg:space-x-6"
            >
              <Text className="font-bold text-lg text-white">
                Public Users
              </Text>
              <div className="mt-3">
                <CustomSegmentedControl
                  options={[
                    { label: "All Users", value: "all" },
                    { label: "Active", value: "active" },
                    { label: "Inactive", value: "inactive" },
                  ]}
                  value={selectedCategoryForPublicUsers}
                  onChange={handleSegmentChangeForPublicUsers}
                />
              </div>
            </Group>
            <Box
              position="apart"
              mb="md"
              className="flex flex-col lg:flex-row justify-start lg:space-x-1 space-y-3 lg:space-y-0"
            >
              <SearchInput
                placeholder="Search..."
                value={searchForPublicUsers}
                onChange={(e) => setSearchForPublicUsers(e.currentTarget.value)}
              />
              <Button
                leftSection={<IconPlus color="white" />}
                onClick={() => handleAddNewUser("non-organization")}
                className="w-full bg-[var(--bgGrey)] text-white hover:bg-[#3a3a3a] transition-colors"
              >
                Add New User
              </Button>
            </Box>
          </div>
        </div>
        <UserTable
          data={publicUserData?.users}
          showSearch={false}
          activePage={activePageForPublicUsers}
          limit={limitForPublicUsers}
          onLimitChange={handleLimitChangeForPublicUsers}
          setActivePage={setActivePageForPublicUsers}
          setEditUserData={(data) => {
            setEditUserData(data);
            openUserModal();
          }}
          onDataUpdate={() => {
            publicUserRefetch();
          }}
          metaData={publicUserData?.meta}
          isLoading={isPublicUserFetching}
        />
      </Card>
      <UserModal
        opened={openedUserModal}
        userType={userType}
        onClose={handleCloseModal}
        userData={editUserData}
        onDataUpdate={() => {
          userRefetch();
          publicUserRefetch();
          closeUserModal();
        }}
      />
    </div>
  );
};

export default Users;
