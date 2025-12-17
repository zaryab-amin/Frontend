import { Card, Image, Progress, Text, Title, Flex, Box } from "@mantine/core";
import CustomVideoPlayer from "../Courses/CustomVideoPlayer";

const CourseProgressCard = ({
  cardText,
  cardTitle,
  cardImageSrc,
  progress,
  video,
}) => {
  return (
    <Card
      className="rounded-xl cursor-pointer"
      p="lg"
      radius={16}
      style={{ backgroundColor: "#1A1A1B", border: "1px solid #4b4b4b" }}
    >
      {video ? (
        <Box>
          <CustomVideoPlayer video={video} height="260px" darkMode={true} />
        </Box>
      ) : (
        <Image
          src={cardImageSrc}
          h={44}
          w={44}
          alt="Course Image"
          style={{ filter: "brightness(1.2)" }}
        />
      )}

      <Title mt={30} size={"17px"} fw={600} c="white">
        {cardTitle}
      </Title>

      <Flex mt={10} align={"center"} gap={10} wrap="wrap">
        <Text size="12px" className="text-gray-400">
          {cardText}
        </Text>
      </Flex>

      {/* ✅ New Progress Section */}
      <Flex mt={20} align="center" justify="space-between" gap={10}>
        <Text size="12px" className="text-gray-300">
          Overall Progress
        </Text>

        <Box style={{ flex: 1 }}>
          <Progress
            value={progress}
            color="#2ac6a4"
            radius="md"
            size="sm"
            style={{ margin: "0 10px" }}
          />
        </Box>

        <Text size="12px" className="text-gray-300" style={{ minWidth: 30, textAlign: "right" }}>
          {progress}%
        </Text>
      </Flex>
    </Card>
  );
};

export default CourseProgressCard;
