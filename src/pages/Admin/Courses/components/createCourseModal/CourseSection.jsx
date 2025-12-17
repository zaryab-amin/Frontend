import {
  ActionIcon,
  Box,
  Button,
  Center,
  Flex,
  Image,
  Loader,
  Modal,
  Select,
  Text,
  Title,
} from "@mantine/core";
import DynamicAccordion from "./components/CustomAccordian";
import { IconArrowNarrowLeft, IconChevronDown, IconEdit } from "@tabler/icons-react";
import { useNavigate, useParams } from "react-router-dom";
import { useMutation, useQuery } from "@tanstack/react-query";
import { api } from "../../../../../config/api";
import { API_URL } from "../../../../../config";
import {
  showErrorNotification,
  showSuccessNotification,
} from "../../../../../components/CustomToast";
import CreateCourseModal from ".";
import { useDisclosure } from "@mantine/hooks";
import IconEditPurple from "../../../../../assets/assets/IconEditPurple.svg";
import DOMPurify from "dompurify";
import { useState } from "react";
import { useAcademyStore } from "../../../../../store/useStore";

const CourseSection = () => {
  const [showStripeModal, setShowStripeModal] = useState(false);

  const prescientOrganizationId = import.meta.env.VITE_PRECIENT_ORGANIZATION_ID;

  const { user } = useAcademyStore();
  const { courseId } = useParams();
  const navigate = useNavigate();

  const [
    openedCreateCourseModal,
    { close: closeCreateCourseModal, open: openCreateCourseModal },
  ] = useDisclosure(false);

  const {
    data: course,
    isFetching: isCourseFetching,
    refetch: courseRefetch,
  } = useQuery({
    queryKey: ["get-course-by-id", courseId],
    queryFn: async () => {
      try {
        const res = await api.get(
          `${API_URL}/course/getCourseForAdmin/${courseId}`
        );

        const data = res?.data?.data;
        return data;
      } catch {
        return {};
      }
    },
    enabled: !!courseId,
    refetchOnWindowFocus: false,
  });

  const { mutateAsync: updateCourseStatus, isPending: isCourseStatusUpdating } =
    useMutation({
      mutationKey: ["updateCourseStatus"],
      mutationFn: async (payload) => {
        const res = await api.put(
          `${API_URL}/course/updateCourseStatus/${payload.id}`,
          payload.values
        );
        return res.data;
      },
      onSuccess: () => {
        showSuccessNotification("Course status updated successfully");
      },
      onError: () => {
        showErrorNotification("Failed to update course status");
      },
    });

  const { mutateAsync: updateCoursePrivacy } = useMutation({
    mutationKey: ["updateCoursePrivacy"],
    mutationFn: async (payload) => {
      const res = await api.put(
        `${API_URL}/course/updateCoursePrivacy/${payload.id}`,
        payload.values
      );
      return res.data;
    },
    onSuccess: () => {
      showSuccessNotification("Course privacy updated successfully");
    },
    onError: () => {
      showErrorNotification("Failed to update course privacy");
    },
  });

  const navigateToCoursesPage = () => {
    navigate(-1)
  };

  const toggleCourseStatus = async () => {
  // Remove the Stripe check and directly update course status
  await updateCourseStatus({
    id: course?._id,
    values: { status: course?.status === "draft" ? "published" : "draft" },
  });
  courseRefetch();
};

  const toggleCoursePrivacy = async (privacy) => {
    await updateCoursePrivacy({
      id: course?._id,
      values: {
        coursePrivacy: privacy,
      },
    });
    courseRefetch();
  };

  const handleCloseCreateCourseModal = () => {
    courseRefetch();
    closeCreateCourseModal();
  };

  return (
     <Box className="bg-[#1e1e1e] text-white min-h-screen">
      {isCourseFetching ? (
        <Center style={{ height: "100%" }}>
          <Loader color="violet" />
        </Center>
      ) : (
        <Box>
          {/* Header Section */}
          <Box
            className="border-b border-[#3d3d3d]  bg-cover bg-center"
            mr="auto"
            ml="auto"
          >
            <Box p={20}>
              {/* Header Title Row */}
              <Box
                p="20px 20px 25px 20px"
                className="flex flex-col lg:flex-row justify-between w-full"
              >
                <Flex align="center" gap={10}>
                  <ActionIcon
                    onClick={navigateToCoursesPage}
                    variant="transparent"
                    className="text-gray-300 hover:text-white"
                  >
                    <IconArrowNarrowLeft className="w-8 h-8" />
                  </ActionIcon>
                  <Title className="text-[22px] lg:text-[26px] font-semibold text-white">
                    Create Course
                  </Title>
                </Flex>

                <Box className="flex flex-col lg:flex-row lg:space-x-2 space-y-2 lg:space-y-0 items-start mt-3 lg:mt-0">
                  <Select
                    rightSection={<IconChevronDown size={16} />}
                    classNames={{
                      input:
                        "text-xs sm:text-sm md:text-base bg-[var(--bgGrey)] border border-[#4b4b4b] text-[#a78bfa] font-semibold rounded-md w-full sm:w-auto py-2 focus:border-[#7c3aed]",
                      dropdown:
                        "mt-1 bg-[var(--bgGrey)] border border-[#4b4b4b] text-white",
                      item: "text-xs sm:text-sm md:text-base text-white hover:bg-[#3d3d3d]",
                    }}
                    allowDeselect={false}
                    data={[
                      { value: "private", label: "Make Course Private" },
                      { value: "public", label: "Make Course Public" },
                      {
                        value: "organization",
                        label: "Make Organization-Specific",
                      },
                    ]}
                    value={course?.coursePrivacy}
                    onChange={(data) => toggleCoursePrivacy(data)}
                  />

                  <Button
                    onClick={toggleCourseStatus}
                    disabled={isCourseStatusUpdating}
                    className={`w-full text-white ${
                      course?.status === "draft"
                        ? "bg-[#427A8A]"
                        : "bg-[#4b4b4b]"
                    }`}
                  >
                    {course?.status === "draft" ? "Publish" : "Unpublish"} Course
                  </Button>
                </Box>
              </Box>

              {/* Course Info */}
              <Box px={25} className="flex gap-x-2 items-center w-full">
                <Text
                  className="text-[20px] font-semibold text-white"
                >
                  {course?.courseName}
                </Text>
                <ActionIcon
                  variant="transparent"
                  w={20}
                  h={20}
                  onClick={openCreateCourseModal}
                  className="hover:scale-110 transition-all"
                >
                  <IconEdit stroke={2} color="#427A8A"/>

                </ActionIcon>
              </Box>

              <Box px={25} className="flex gap-x-1 mt-2 items-center w-full">
                <Text
                  className="text-[#b3b3b3] text-[15px] font-normal"
                  dangerouslySetInnerHTML={{
                    __html: DOMPurify.sanitize(
                      course?.description?.length > 80
                        ? `${course?.description.slice(0, 80)}...`
                        : course?.description
                    ),
                  }}
                />
              </Box>
            </Box>
          </Box>

          {/* Main Content */}
          <Flex
            align="center"
            justify="center"
            className="bg-[#1e1e1e]"
            h="calc(100vh - 155px)"
            mr="auto"
            ml="auto"
            p={30}
          >
            <Box
              w="100%"
              maw={1600}
              mt={20}
              className="h-full overflow-auto rounded-[22px] border border-[#3d3d3d] shadow-md"
            >
              <DynamicAccordion course={course} />
            </Box>
          </Flex>
        </Box>
      )}

      {/* Modals */}
      <CreateCourseModal
        opened={openedCreateCourseModal}
        onClose={handleCloseCreateCourseModal}
        courseData={course}
      />

      <Modal
        opened={showStripeModal}
        onClose={() => setShowStripeModal(false)}
        title={<Text className="text-white">Connect Stripe to Publish</Text>}
        size="md"
        classNames={{
          content: "bg-[var(--bgGrey)] text-white",
          header: "bg-[var(--bgGrey)] text-white border-b border-[#4b4b4b]",
          body: "bg-[var(--bgGrey)]",
        }}
      >
        <div className="space-y-6">
          <div className="text-justify my-3">
            <h3 className="text-lg font-semibold mb-2 text-white">
              Stripe Connection Required
            </h3>
            <p className="text-gray-400">
              To publish your course and start accepting payments, connect your
              Stripe account. This ensures secure transactions and proper
              revenue distribution.
            </p>
          </div>

          <div className="bg-[#42728A]/30 p-4 rounded-lg border border-[#42728A]">
            <p className="text-sm ">
              Once connected, you’ll be able to:
              <ul className="list-disc ml-5 mt-2 space-y-1">
                <li>Accept payments from users</li>
                <li>Track your earnings</li>
                <li>Receive automatic payouts</li>
              </ul>
            </p>
          </div>

          <div className="flex justify-end space-x-3">
            <Button
              variant="outline"
              onClick={() => setShowStripeModal(false)}
              className="border-[#6b7280] text-gray-300 hover:bg-[#3d3d3d]"
            >
              Cancel
            </Button>
            <Button
              onClick={() => (window.location.href = '/settings')}
              className="bg-[#427A8A] text-white"
            >
              Connect Stripe
            </Button>
          </div>
        </div>
      </Modal>
    </Box>
  );
};

export default CourseSection;
