import {
  Box,
  Button,
  Card,
  Center,
  Flex,
  Group,
  Loader,
  Notification,
  Pagination,
  Select,
  SimpleGrid,
  Text,
  TextInput,
} from "@mantine/core";
import {
  IconAdjustmentsHorizontal,
  IconCheck,
  IconChevronDown,
  IconChevronLeft,
  IconChevronRight,
  IconChevronsLeft,
  IconChevronsRight,
  IconPlus,
  IconSearch,
  IconX,
} from "@tabler/icons-react";
import CourseProgressCard from "../../components/Cards/CourseProgressCard";
import CourseCards from "../../components/Cards/CourseCards";
import { useEffect, useState, useRef } from "react";
import { useDisclosure } from "@mantine/hooks";
import CourseFilterModal from "../../components/Modal/CourseFilterModal";
import { useMutation, useQuery } from "@tanstack/react-query";
import { API_URL } from "../../config";
import { api } from "../../config/api";
import { useNavigate, useSearchParams } from "react-router-dom";
import { getCourseTypeImage } from "../../utils/constants";
import { getCourseProgress } from "../../utils";
import MarketPlace from "../Client/MarketPlace";
import {
  showErrorNotification,
  showSuccessNotification,
} from "../../components/CustomToast";
import { useAcademyStore } from "../../store/useStore";
import AdminCoursePage from "../Admin/Courses";
import CreateCourseModal from "../Admin/Courses/components/createCourseModal";
import CompnayProfile from "../../assets/CompanyProfile.png"

export default function CoursesPage() {
  const [searchParams] = useSearchParams();
  const [showNotification, setShowNotification] = useState(false);
  const [notificationData, setNotificationData] = useState({
    message: "",
    type: "success",
  });
  const [activePage, setActivePage] = useState(1);

  const status = searchParams.get("status");
  const purchaseId = searchParams.get("purchaseId");
  const hasAttemptedVerification = useRef(false);
  const navigate = useNavigate();
  const { user } = useAcademyStore();

  const isAdmin = user?.role === "admin" || user?.role === "super-admin";

  const initialFilterValues = {
    search: "",
    category: [],
    difficultyLevel: [],
    minAmount: 0,
    maxAmount: 0,
    pricing: "allCourses",
  };

  const [courseType, setCourseType] = useState("all");
  const [queryFilter, setQueryFilter] = useState(initialFilterValues);

  const [
    openedFilterModal,
    { close: closeFilterModal, open: openFilterModal },
  ] = useDisclosure(false);

  useEffect(() => {
    setQueryFilter(initialFilterValues);
    setActivePage(1); // Reset pagination to page 1 for consistency
  }, [courseType]);

  const {
    data: coursesData,
    isFetching: isCoursesFetching,
    refetch,
  } = useQuery({
    queryKey: ["get-courses-by-category", activePage, courseType, queryFilter],
    queryFn: async () => {
      try {
        const query = [];
        if (queryFilter.search) query.push(`search=${queryFilter.search}`);
        if (queryFilter.category)
          query.push(`category=${queryFilter.category}`);
        if (queryFilter.difficultyLevel)
          query.push(`difficultyLevel=${queryFilter.difficultyLevel}`);
        if (queryFilter.minAmount)
          query.push(`minAmount=${queryFilter.minAmount}`);
        if (queryFilter.maxAmount)
          query.push(`maxAmount=${queryFilter.maxAmount}`);
        if (queryFilter.pricing) query.push(`pricing=${queryFilter.pricing}`);

        const queryString = query.join("&");
        let res;
        if (courseType === "subscribed") {
          res = await api.get(
            `${API_URL}/purchase?page=${activePage}&${queryString}`
          );
        } else if (courseType === "invited") {
          res = await api.get(
            `${API_URL}/invites/course?page=${activePage}&${queryString}`
          );
        } else if (courseType === "free") {
          res = await api.get(
            `${API_URL}/course?courseType=free&page=${activePage}&${queryString}`
          );
        } else if (courseType === "all") {
          res = await api.get(
            `${API_URL}/course?page=${activePage}&${queryString}`
          );
        }

        const data = res?.data;
        if (data?.data) {
          data.data.sort((a, b) => {
            const numA = parseInt(a.courseName.match(/\d+/)?.[0] || 0);
            const numB = parseInt(b.courseName.match(/\d+/)?.[0] || 0);
            return numA - numB;
          });
        }
        return data;
      } catch {
        return [];
      }
    },
    refetchOnWindowFocus: false,
  });

  const {
    data: inprogressCoursesData,
    isFetching: isInprogressCoursesFetching,
  } = useQuery({
    queryKey: ["get-inprogress-courses"],
    queryFn: async () => {
      try {
        const res = await api.get(`${API_URL}/purchase/in-progress?limit=4`);
        const data = res?.data?.data;
        return data;
      } catch {
        return [];
      }
    },
    refetchOnWindowFocus: false,
  });

  const verifyPayment = async (body) => {
    const response = await api.put(`${API_URL}/purchase/verify-payment`, body);
    return response.data;
  };

  const { mutate: verifyPaymentMutation } = useMutation(verifyPayment, {
    onSuccess: (data) => {
      console.log("Payment verification successful:", data);
      refetch();
      showSuccessNotification("Your payment has been verified successfully");
    },
    onError: (error) => {
      console.error("Error verifying payment:", error);
      showErrorNotification(
        "There was an issue verifying your payment. Please try again."
      );
    },
  });

  const handleCloseCreateCourseModal = () => {
    refetch();
    closeCreateCourseModal();
  };

  const [
    openedCreateCourseModal,
    { close: closeCreateCourseModal, open: openCreateCourseModal },
  ] = useDisclosure(false);

  const courseTypeMapping = {
    all: "All courses",
    subscribed: "Purchased courses",
    invited: "Invited courses",
    free: "Free courses",
    adminCourses: "Admin Courses",
  };

  const navigateToContinueCourses = () => {
    navigate("/course/continue");
  };

  useEffect(() => {
    const verificationKey = `payment_verification_${purchaseId}`;
    const hasBeenVerified = localStorage.getItem(verificationKey);

    if (
      status &&
      purchaseId &&
      !hasAttemptedVerification.current &&
      !hasBeenVerified
    ) {
      if (status === "success") {
        try {
          hasAttemptedVerification.current = true;
          localStorage.setItem(verificationKey, "true");
          verifyPaymentMutation({ purchaseId });

          setNotificationData({
            message:
              "Course purchased successfully! You can now access it in your purchased courses.",
            type: "success",
          });
        } catch (error) {
          console.error("Error verifying purchase:", error);
          localStorage.removeItem(verificationKey);
          setNotificationData({
            message:
              "There was an issue verifying your purchase. Please contact support.",
            type: "error",
          });
        }
      } else if (status === "cancelled") {
        try {
          hasAttemptedVerification.current = true;
          localStorage.setItem(verificationKey, "true");
          verifyPaymentMutation({ purchaseId });

          setNotificationData({
            message: "Course purchase was cancelled. You can try again later.",
            type: "error",
          });
        } catch (error) {
          localStorage.removeItem(verificationKey);
          console.error("Error cancelling purchase:", error);
        }
      }

      setShowNotification(true);

      // Clear the URL parameters after handling
      const newUrl = window.location.pathname;
      window.history.replaceState({}, "", newUrl);
    }

    return () => {
      hasAttemptedVerification.current = false;
    };
  }, [status, purchaseId]);

  const totalPages = Math.ceil(
    (coursesData?.meta?.total || 0) / (coursesData?.meta?.perPage || 10)
  );

  const products = [
      {
        title: "Alara",
        desc: "ODIN Empowers Businesses With Advanced AI-Driven Sentiment Analysis, Topic Discovery, And Trend Forecasting To Make Smarter Decisions.",
        image: CompnayProfile,
      },
      {
        title: "ODIN",
        desc: "ODIN Empowers Businesses With Advanced AI-Driven Sentiment Analysis, Topic Discovery, And Trend Forecasting To Make Smarter Decisions.",
        image: CompnayProfile,
      },
      {
        title: "Digital Eye",
        desc: "ODIN Empowers Businesses With Advanced AI-Driven Sentiment Analysis, Topic Discovery, And Trend Forecasting To Make Smarter Decisions.",
        image: CompnayProfile,
      },
      {
        title: "B3",
        desc: "ODIN Empowers Businesses With Advanced AI-Driven Sentiment Analysis, Topic Discovery, And Trend Forecasting To Make Smarter Decisions.",
        image: CompnayProfile,
      },
    ];
  return (
    <Box my={10}>
 
 <Text className="text-white text-[16px] lg:text-[22px] font-semibold tracking-wide">
    Courses
  </Text>
    
    {isAdmin && (
      <Button
        leftSection={<IconPlus size={18} />}
        onClick={openCreateCourseModal}
        className="font-medium text-[14px] bg-[#427A8A] hover:bg-[#5299ab] text-white rounded-xl px-4 h-12"
      >
        Add Course
      </Button>
    )}

      <Box my={20}>
        {isCoursesFetching ? (
          <Center style={{ height: "100%" }}>
            <Loader />
          </Center>
        ) : (
              <>
                {coursesData?.data?.length > 0 ? (
                  // <SimpleGrid
                  //   cols={{ base: 1, md: 2, lg: 4 }}
                  //   spacing={{ base: 10, sm: 20 }}
                  //   verticalSpacing={{ base: "md", sm: "xl" }}
                  // >
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">

                    {(coursesData?.data || [])?.map((course) => (
                      <CourseCards
                        key={course?._id}
                        course={course}
                        courseType={courseType}
                      />
                    ))}

                    {/* {(products || [])?.map((item, ind) => (
                      <CourseCards
                        key={ind}
                        image={item.image}
                        title={item.title}
                        description={item.desc}
                      />
                    ))} */}
                  {/* </SimpleGrid> */}
                  </div>
                ) : (
                  <Text
                    mt={10}
                    // c={"var(--textBlack)"}
                    fw={500}
                    size="18px"
                    className="text-center"
                  >
                    No Courses found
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
                      rightSection={
                        <IconChevronDown size={14} color="#d1d5db" />
                      }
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
        courseType={courseType}
        opened={openedFilterModal}
        onClose={closeFilterModal}
        queryFilter={queryFilter}
        setQueryFilter={setQueryFilter}
      />
      <CreateCourseModal
        opened={openedCreateCourseModal}
        onClose={handleCloseCreateCourseModal}
      />
      {showNotification && (
        <Notification
          icon={
            notificationData.type === "success" ? (
              <IconCheck size="1.1rem" />
            ) : (
              <IconX size="1.1rem" />
            )
          }
          color={notificationData.type === "success" ? "teal" : "red"}
          title={notificationData.type === "success" ? "Success" : "Notice"}
          onClose={() => setShowNotification(false)}
          mt="md"
        >
          {notificationData.message}
        </Notification>
      )}
    </Box>
  );
}
