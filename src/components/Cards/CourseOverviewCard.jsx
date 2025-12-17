import { Box, Button, Card, Flex, Image, Text } from "@mantine/core";
import { Badge } from "antd";
import {
  IconCertificate,
  IconClipboardText,
  IconPlayerPlayFilled,
  IconRefresh,
  IconTagFilled,
} from "@tabler/icons-react";
import { useDisclosure, useMediaQuery } from "@mantine/hooks";
import { useNavigate } from "react-router-dom";
import PurchaseModal from "../Modal/PurchaseModal";
import { getRandomPlaceholderImage } from "../../utils/randomPlaceholderImage";

const CourseOverviewCard = ({ course, status }) => {
  const navigate = useNavigate();
  const lg = useMediaQuery("(min-width: 1300px)");

  const navigateToLearningPage = () => {
  const url = `/course/${course._id}/module?status=${status}`;
  navigate(url);
};

  // const navigateToLearningPage = () => {
  //   const url = `/course/${course._id}/module?status=${status}`;
  //   const features = "width=1200,height=800,scrollbars=yes,resizable=yes";
  //   window.open(url, "_blank", features);
  // };

  const [opened, { open, close }] = useDisclosure(false);

  const placeholderObj = getRandomPlaceholderImage();

  const arrayOfColors = [
    "#ff8d68",
    "#3c827c",
    "#ffc869",
    "#3683a8",
    "#a485ff",
    "#5dbeff",
    "#3b3b42",
    "#53ecbb",
  ];

  function getRandomColor() {
    const randomIndex = Math.floor(Math.random() * arrayOfColors.length);
    return arrayOfColors[randomIndex];
  }

  const badgeColor = placeholderObj?.color || getRandomColor();

  return (
    <Card  
      style={{ backgroundColor: "#1A1A1B", border: "1px solid #4b4b4b" }}
      miw={lg ? 350 : "100%"}
    >
      <div className="relative">
        <Image
          src={course?.courseImage}
          fallbackSrc={placeholderObj.image}
          alt={"Image"}
          height={160}
          maw={lg ? 350 : "100%"}
          className="rounded-xxl w-full object-cover"
        />

        {/* <Badge
          className="absolute top-2 right-2 bg-opacity-80 text-white"
          variant="filled"
          style={{ backgroundColor: badgeColor }}
        >
          {course?.courseCategory || "Design"}
        </Badge> */}
      </div>
      {course?.courseType === "premium" && status !== "purchased" ? (
        <Button leftSection={<IconTagFilled className="w-5" />} className="!bg-[var(--primaryBlue)] mt-5" onClick={open}>
          Buy
        </Button>
      ) : course?.courseType === "free" && status !== "purchased" ? (
        <Button leftSection={<IconTagFilled className="w-5" />} className="!bg-[var(--primaryBlue)] mt-5" onClick={open}>
          Get Enrolled
        </Button>
      ) : (
        <Button
          leftSection={<IconPlayerPlayFilled />}
          onClick={navigateToLearningPage}
          className="!bg-[var(--primaryBlue)] mt-5"
        >
          Continue learning
        </Button>
      )}

      <Box mt={25}>
        <Text c={"white"} size="16px" fw={600}>
          This course includes:
        </Text>
        <Box>
          <Flex align={"center"} gap={5} mt={15}>
            <IconClipboardText className="text-gray-300" />
            <Text size="14px" className="text-gray-300">
              {course?.lectures?.length} on-demand lecture
            </Text>
          </Flex>
          {/* <Flex align={"center"} gap={5} mt={15}>
            <IconDownload color={"var(--textBlack)"} />
            <Text size="14px" c={"var(--textBlack)"}>
              26 downloadable resources
            </Text>
          </Flex> */}
          <Flex align={"center"} gap={5} mt={15}>
            <IconRefresh className="text-gray-300" />
            <Text size="14px" className="text-gray-300">
              Full lifetime access
            </Text>
          </Flex>
          {course?.courseType !== "free" && (
            <Flex align={"center"} gap={5} mt={15}>
              <IconCertificate className="text-gray-300" />
              <Text size="14px" className="text-gray-300">
                Certificate of completion
              </Text>
            </Flex>
          )}
        </Box>
      </Box>
      <PurchaseModal opened={opened} close={close} courseId={course?._id} />
    </Card>
  );
};

export default CourseOverviewCard;
