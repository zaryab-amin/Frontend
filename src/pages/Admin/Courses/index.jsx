import {
  Box,
  Button,
  Center,
  Flex,
  Group,
  Image,
  Loader,
  Pagination,
  Select,
  SimpleGrid,
  Text,
  TextInput,
} from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";
import {
  IconAdjustmentsHorizontal,
  IconChevronDown,
  IconChevronLeft,
  IconChevronRight,
  IconChevronsLeft,
  IconChevronsRight,
  IconPlus,
  IconSearch,
} from "@tabler/icons-react";
import { useState } from "react";
import styles from "./style.module.css";
import CourseFilterModal from "../../../components/Modal/CourseFilterModal";
import CreateCourseModal from "./components/createCourseModal";
import CourseCards from "./components/CourseCard";
import { api } from "../../../config/api";
import { API_URL } from "../../../config";
import { useQuery } from "@tanstack/react-query";
import IconFilter from "../../../assets/assets/IconFilter.svg";

const AdminCoursePage = ({ queryFilter, activePage, setActivePage, setQueryFilter }) => {
  const initialFilterValues = {
    search: "",
    category: [],
    difficultyLevel: [],
    minAmount: 0,
    maxAmount: 0,
    pricing: "allCourses",
  };
 

  const [
    openedFilterModal,
    { close: closeFilterModal, open: openFilterModal },
  ] = useDisclosure(false);

  const [
    openedCreateCourseModal,
    { close: closeCreateCourseModal, open: openCreateCourseModal },
  ] = useDisclosure(false);

  const {
    data: coursesData,
    isFetching: isCoursesFetching,
    refetch: coursesRefetch,
  } = useQuery({
    queryKey: ["get-courses-by-category", activePage, queryFilter],
    queryFn: async () => {
      try {
        const query = [];
        if (queryFilter.search) query.push(`search=${queryFilter.search}`);
        if (queryFilter.category && queryFilter.category.length > 0)
          query.push(`category=${queryFilter.category.join(",")}`);
        if (queryFilter.difficultyLevel && queryFilter.difficultyLevel.length > 0)
          query.push(`difficultyLevel=${queryFilter.difficultyLevel.join(",")}`);
        if (queryFilter.minAmount) query.push(`minAmount=${queryFilter.minAmount}`);
        if (queryFilter.maxAmount) query.push(`maxAmount=${queryFilter.maxAmount}`);
        if (queryFilter.pricing) query.push(`pricing=${queryFilter.pricing}`);

        const queryString = query.join("&");

        const res = await api.get(
          `${API_URL}/course/getCreatedCourses?page=${activePage}&${queryString}`
        );
        const data = res?.data;
        return data;
      } catch (error) {
        console.error("Error fetching marketplace courses:", error);
        return [];
      }
    },
    refetchOnWindowFocus: false,
  });

  const handleCloseCreateCourseModal = () => {
    coursesRefetch();
    closeCreateCourseModal();
  };

  const totalPages = Math.ceil(
    (coursesData?.meta?.total || 0) / (coursesData?.meta?.perPage || 10)
  );

  return (
    <Box>
      {/* Render CourseCards dynamically */}
      <Box mt={20}>
        {isCoursesFetching ? (
          <Center style={{ height: "100%" }}>
            <Loader />
          </Center>
        ) : (
          <>
            {coursesData?.data?.length > 0 ? (
              <SimpleGrid
                cols={{ base: 1, md: 2, lg: 4 }}
                spacing={{ base: 10, sm: 20 }}
                verticalSpacing={{ base: "md", sm: "xl" }}
              >
                {(coursesData?.data || [])?.map((course) => {
                  return (
                    <CourseCards
                      key={course?._id}
                      course={course}
                      coursesRefetch={coursesRefetch}
                    />
                  );
                })}
              </SimpleGrid>
            ) : (
              <Text size="lg" align="center" mt={40}>
                No courses available.
              </Text>
            )}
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
                  onChange={(value) => setActivePage(Number(value))}
                  data={Array.from({ length: totalPages }, (_, index) => ({
                    value: (index + 1).toString(),
                    label: (index + 1).toString(),
                  }))}
                  className="w-[70px]"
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
                  rightSection={<IconChevronDown size={14} color="#d1d5db" />}
                />

                <Text size="sm" ml="xs" className="text-gray-300">
                  of {totalPages || 0}
                </Text>
              </div>

              <Pagination
                total={totalPages}
                page={activePage}
                onChange={setActivePage}
                withEdges
                radius="md"
                className="flex justify-center items-center"
                styles={{
                  control: {
                    backgroundColor: "#1A1A1B",
                    color: "#fff",
                    border: "1px solid #4b4b4b",
                    "&:hover": {
                      backgroundColor: "red",
                    },
                  },
                  item: {
                    backgroundColor: "#1A1A1B",
                    color: "#fff",
                    border: "1px solid #4b4b4b",
                    borderRadius: "8px",
                    "&[data-active]": {
                      backgroundColor: "#427A8A !important",
                      color: "#fff",
                      borderColor: "#427A8A",
                    },
                  },
                }}
                nextIcon={IconChevronRight}
                previousIcon={IconChevronLeft}
                firstIcon={IconChevronsLeft}
                lastIcon={IconChevronsRight}
              />
            </Group>
          </>
        )}
      </Box>

      <CourseFilterModal
        courseType={'adminCourses'}
        opened={openedFilterModal}
        onClose={closeFilterModal}
        queryFilter={queryFilter}
        setQueryFilter={setQueryFilter}
      />
      <CreateCourseModal
        opened={openedCreateCourseModal}
        onClose={handleCloseCreateCourseModal}
      />
    </Box>
  );
};

export default AdminCoursePage;
