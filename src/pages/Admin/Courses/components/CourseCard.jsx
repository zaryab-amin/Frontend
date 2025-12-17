import {
  ActionIcon,
  Badge,
  Card,
  Divider,
  Flex,
  Group,
  Image,
  Menu,
  Text,
} from "@mantine/core";
import {
  IconDots,
  IconEdit,
  IconReceipt,
  IconTrash,
} from "@tabler/icons-react";
import DOMPurify from "dompurify";
import { useNavigate } from "react-router-dom";
import IconDifficultyBeginner from "../../../../assets/CourseIcons/DifficultyBeginner.png";
import IconDifficultyIntermediate from "../../../../assets/CourseIcons/DifficultyIntermediate.png";
import IconDifficultyAdvanced from "../../../../assets/CourseIcons/DifficultyAdvanced.png";
import { getRandomPlaceholderImage } from "../../../../utils/randomPlaceholderImage";
import { QueryClient, useMutation } from "@tanstack/react-query";
import { api } from "../../../../config/api";
import { API_URL } from "../../../../config";
import {
  showErrorNotification,
  showSuccessNotification,
} from "../../../../components/CustomToast";

const CourseCards = ({ course, coursesRefetch }) => {
  const navigate = useNavigate();

  const { mutateAsync: deleteCourse, isLoading: isDeleteLoading } = useMutation(
    {
      mutationKey: ["deleteCourse", course?._id],
      mutationFn: async (courseId) => {
        const res = await api.delete(`${API_URL}/course/delete/${courseId}`);
        return res.data;
      },
      onSuccess: () => {
        showSuccessNotification("Course deleted successfully");
        coursesRefetch();
      },
      onError: (error) => {
        showErrorNotification(
          error?.response?.data?.message || "Failed to delete course"
        );
      },
    }
  );

  const handleDelete = async () => {
    try {
      await deleteCourse(course?._id);
    } catch (error) {
      console.error("Error deleting course:", error);
    }
  };

  const difficultyIconMapping = {
    beginner: IconDifficultyBeginner,
    intermediate: IconDifficultyIntermediate,
    advanced: IconDifficultyAdvanced,
  };

  const difficultyTextMapping = {
    beginner: "Beginner",
    intermediate: "Intermediate",
    advanced: "Advanced",
  };

  const navigateToCourseCreationPage = () => {
    navigate(`/course/${course?._id}/edit`);
  };

  const navigateToCourseInvoicesPage = () => {
    navigate(`/course/${course?._id}/invoices`);
  };

  const placeholderObj = getRandomPlaceholderImage();

  console.log("course------------->", course?.courseCategory);

  return (
    <Card
      key={course?._id}
      className="bg-[var(--bgGrey)] rounded-xl cursor-pointer"
      padding="xs"
      radius="14px"
      style={{ border: "1px solid #4b4b4b" }} // Optional border for contrast
    >
      {/* Top Image Section */}
      <div className="relative">
        <Menu
          className="absolute left-2 top-2 z-10"
          shadow="md"
          width={200}
          withArrow
        >
          <Menu.Target>
            <ActionIcon variant="transparent" color="white">
              <IconDots
                size={25}
                color="white"
                className="cursor-pointer"
              />
            </ActionIcon>
          </Menu.Target>

          <Menu.Dropdown
            style={{
              backgroundColor: "#3a3a3a",
              borderRadius: "8px",
              overflow: "hidden",
            }}
          >
            <Menu.Item
              leftSection={<IconEdit size={16} color="white" />}
              onClick={navigateToCourseCreationPage}
              styles={() => ({
                item: {
                  "&:hover": {
                    backgroundColor: "#427A8A",
                    color: "white",
                  },
                },
                itemHovered: {
                  backgroundColor: "#427A8A",
                  color: "white",
                },
                itemSelected: {
                  backgroundColor: "#427A8A",
                  color: "white",
                },
              })}
            >
              Edit
            </Menu.Item>

            {!course?.isPublished ? (
              <Menu.Item
                color="red"
                leftSection={<IconTrash size={16} color="white" />}
                onClick={handleDelete}
                styles={() => ({
                  item: {
                    "&:hover": {
                      backgroundColor: "#ff4d4f",
                      color: "white",
                    },
                  },
                  itemHovered: {
                    backgroundColor: "#ff4d4f",
                    color: "white",
                  },
                  itemSelected: {
                    backgroundColor: "#ff4d4f",
                    color: "white",
                  },
                })}
              >
                Delete
              </Menu.Item>
            ) : (
              <Menu.Item
                leftSection={<IconReceipt size={16} color="white" />}
                onClick={navigateToCourseInvoicesPage}
                styles={() => ({
                  item: {
                    "&:hover": {
                      backgroundColor: "#427A8A",
                      color: "white",
                    },
                  },
                  itemHovered: {
                    backgroundColor: "#427A8A",
                    color: "white",
                  },
                  itemSelected: {
                    backgroundColor: "#427A8A",
                    color: "white",
                  },
                })}
              >
                Invoices
              </Menu.Item>
            )}
          </Menu.Dropdown>
        </Menu>
        <Image
          src={course?.courseImage}
          fallbackSrc={placeholderObj.image}
          alt="Course background image"
          h={160}
          fit="contain"
          className="rounded-xl w-full object-cover"
          style={{ filter: "brightness(1.2)" }} // Adjust for dark background
        />
        <Badge
          className="absolute top-3 right-2 bg-opacity-80"
          variant="filled"
          color={placeholderObj.color}
          style={{ backgroundColor: `${placeholderObj.color}80`, color: "white" }} // Ensure text is white
        >
          {course?.courseCategory || "Design"}
        </Badge>
      </div>

      {/* Content Section */}
      <Flex align="center" justify="space-between" mt={20}>
        <Text lineClamp={2} h={40} size="18px" fw={600} color="white" lh="22px">
          {course?.courseName}
        </Text>
      </Flex>

      <Text
        lh="22px"
        size="14px"
        mt={10}
        lineClamp={2}
        h={50}
        color="#d1d5db"
        dangerouslySetInnerHTML={{
          __html: DOMPurify.sanitize(course?.description),
        }}
      />

      <Badge
        className="text-white"
        variant="filled"
        color={course?.isPublished ? "teal" : "red"}
      >
        {course?.isPublished ? "Published" : "Not Published"}
      </Badge>

      <Divider my="md" variant="dashed" color="#4b4b4b" />

      {/* Footer Section */}
      <Flex gap={10} align="center" justify="space-between">
        <Group wrap="wrap">
          <Image
            src={
              difficultyIconMapping[course?.difficultyLevel?.toLowerCase()] ||
              IconDifficultyBeginner
            }
            width={13}
            alt="difficulty"
            style={{ filter: "brightness(2)" }} // Adjust for dark background
          />
          <Text size="14px" fw={500} c="#d1d5db">
            {difficultyTextMapping[course?.difficultyLevel] || "Beginner"}
          </Text>
          <Text size="14px" fw={500} c="#d1d5db">
            • {course?.lectures?.length} lectures
          </Text>
        </Group>
        {/* <Text fw={600} size="18px" c="#d1d5db">
          {course?.courseType?.toLowerCase() === "free"
            ? course?.courseType?.toUpperCase()
            : `$${course?.coursePrice}`}
        </Text> */}
      </Flex>
    </Card>
  );
};

export default CourseCards;
