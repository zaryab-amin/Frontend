import { Box, Card, Group, Text } from "@mantine/core";
import CustomSegmentedControl from "../../../components/CustomSegmentedControl";
import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { api } from "../../../config/api";
import { API_URL } from "../../../config";
import OrganizationsTable from "./components/OrganizationTable";
import SearchInput from "../../../components/CustomSearchField";
import { useAcademyStore } from "../../../store/useStore";
import { isPrescientOrganization } from "../../../utils";

const Organizations = () => {
  const { user } = useAcademyStore();

  const [selectedCategory, setSelectedCategory] = useState("all");
  const [activePage, setActivePage] = useState(1);
  const [search, setSearch] = useState("");

  const {
    data: organizationData,
    isFetching: isOrganizationFetching,
    refetch: organizationRefetch,
  } = useQuery({
    queryKey: ["users", selectedCategory, activePage, search],
    queryFn: async () => {
      try {
        const category =
          selectedCategory === "all" ? "" : selectedCategory === "active";
        const response = await api.get(
          `${API_URL}/organization/all?page=${activePage}&category=${category}&search=${search}`
        );
        return response?.data;
      } catch (error) {
        console.error("Error fetching users", error);
        return [];
      }
    },
    enabled: user && isPrescientOrganization(user),
    refetchOnWindowFocus: false,
  });

  return (
    <div className="w-full">
      <Card
        className="mt-8 bg-[var(--bgGrey)] rounded-2xl p-3"
        style={{ height: "calc(100% - 175px)" }}
      >
        <div className="rounded-2xl">
          <div className="flex flex-col lg:flex-row justify-between">
            <Group
              position="apart"
              mb="md"
              className="flex justify-start lg:space-x-6"
            >
              <Text className="font-bold text-lg text-white">
                Organizations
              </Text>
              <div className="mt-3">
                <CustomSegmentedControl
                  options={[
                    { label: "All Users", value: "all" },
                    { label: "Active", value: "active" },
                    { label: "Inactive", value: "inactive" },
                  ]}
                  value={selectedCategory}
                  onChange={setSelectedCategory}
                />
              </div>
            </Group>
            <Box
              position="apart"
              mb="md"
              className="flex flex-col lg:flex-row justify-center items-center lg:space-x-1 space-y-3 lg:space-y-0"
            >
              <SearchInput
                placeholder="Search..."
                value={search}
                onChange={(e) => setSearch(e.currentTarget.value)}
              />
            </Box>
          </div>
        </div>
        <OrganizationsTable
          data={organizationData?.data}
          showSearch={false}
          activePage={activePage}
          setActivePage={setActivePage}
          onDataUpdate={() => {
            organizationRefetch();
          }}
          metaData={organizationData?.meta}
          isLoading={isOrganizationFetching}
        />
      </Card>
    </div>
  );
};

export default Organizations;