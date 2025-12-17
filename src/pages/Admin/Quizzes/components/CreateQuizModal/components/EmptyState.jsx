import { Box, Button, Image, Text } from "@mantine/core";
import { IconPlus } from "@tabler/icons-react";
import Exam from "../../../../../../assets/examImage.png";

const EmptyState = ({ onAddQuestion }) => {
  return (
    <Box className="flex flex-col items-center space-y-7">
      <Image src={Exam} className="w-40 md:w-80 h-64" />
      <Text className="text-primaryText font-semibold text-md lg:text-2xl">
        Create New Quiz
      </Text>
      <Text className="text-[#383838CC] font-normal text-md lg:text-lg text-center">
        The question you add will show up here. Let's add your
        <br /> first question.
      </Text>
      <Button leftSection={<IconPlus />} onClick={onAddQuestion}>
        Add New Question
      </Button>
    </Box>
  );
};

export default EmptyState;
