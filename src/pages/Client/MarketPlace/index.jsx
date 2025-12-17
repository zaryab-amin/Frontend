import {
  Flex,
  Button,
  Text,
  Box,
  Center,
  Loader,
  SimpleGrid,
  TextInput,
  Group,
  Select,
  Pagination,
} from "@mantine/core";
import {
  IconAdjustmentsHorizontal,
  IconChevronLeft,
  IconChevronRight,
  IconChevronsLeft,
  IconChevronsRight,
  IconSearch,
} from "@tabler/icons-react";
import CourseCards from "../../../components/Cards/CourseCards";
import CourseFilterModal from "../../../components/Modal/CourseFilterModal";
import { useDisclosure } from "@mantine/hooks";
import { useQuery } from "@tanstack/react-query";
import { api } from "../../../config/api";
import { API_URL } from "../../../config";

// const MarketPlace = ({ queryFilter, activePage, setActivePage, setQueryFilter }) => {
  const MarketPlace = ({
  queryFilter = {},
  activePage = 1,
  setActivePage = () => {},
  setQueryFilter = () => {},
}) => {
  const [openedFilterModal, { close: closeFilterModal, open: openFilterModal }] =
    useDisclosure(false);

  const {
    data: coursesData,
    isFetching: isCoursesFetching,
  } = useQuery({
    queryKey: [
      "get-courses-for-market-place",
      activePage,
      queryFilter
    ],
    queryFn: async () => {
      try {
        const query = [];
        if (queryFilter.search) query.push(`search=${queryFilter.search}`);
        if (queryFilter.category && queryFilter.category.length > 0)
          query.push(`category=${queryFilter.category.join(",")}`);
        if (
          queryFilter.difficultyLevel &&
          queryFilter.difficultyLevel.length > 0
        )
          query.push(
            `difficultyLevel=${queryFilter.difficultyLevel.join(",")}`
          );
        if (queryFilter.minAmount)
          query.push(`minAmount=${queryFilter.minAmount}`);
        if (queryFilter.maxAmount)
          query.push(`maxAmount=${queryFilter.maxAmount}`);
        if (queryFilter.pricing) query.push(`pricing=${queryFilter.pricing}`);

        const queryString = query.join("&");
        const res = await api.get(
          `${API_URL}/course/getMarketPlaceCourses?page=${activePage}&${queryString}`
        );
        const data = [];
        return data;
      } catch (error) {
        console.error("Error fetching marketplace courses:", error);
        return [];
      }
    },
    refetchOnWindowFocus: false,
  });

  const totalPages = Math.ceil(
    (coursesData?.meta?.total || 0) / (coursesData?.meta?.perPage || 10)
  );

  return (
    <div>
      <Box my={20}>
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
                {(coursesData?.data || [])?.map((course) => (
                  <CourseCards
                    key={course?._id}
                    course={course}
                    courseType="marketPlace"
                  />
                ))}
              </SimpleGrid>
            ) : (
              <Text
                mt={10}
                c={"var(--textBlack)"}
                fw={500}
                size="18px"
                className="text-center"
              >
                No Marketplace Courses found
              </Text>
            )}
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
                  of {totalPages || 0}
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
          </>
        )}
      </Box>
      <CourseFilterModal
        courseType={"marketPlace"}
        opened={openedFilterModal}
        onClose={closeFilterModal}
        queryFilter={queryFilter}
        setQueryFilter={setQueryFilter}
      />
    </div>
  );
};

export default MarketPlace;
