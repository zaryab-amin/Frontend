import { Box, Button, Flex, Text } from "@mantine/core";
import {
  IconArrowLeft,
  IconChecks,
  IconReportSearch,
} from "@tabler/icons-react";
import { useNavigate } from "react-router-dom";
import { Points } from "../../../../../utils/SvgIcons";
import DOMPurify from "dompurify";

const Header = ({ quiz }) => {
  const { name, description, questions, attemptsOfQuiz } = quiz;
  const navigate = useNavigate();

  const handleBack = () => {
    navigate("/home");
  };
  return (
    <Box className="py-8 md:py-8 px-8 md:px-8 text-white flex flex-col justify-center w-full bg-gradient-to-b from-[#AC71F0]/[0.25] to-white/[0.45]">
      <Box className="flex justify-between my-3">
        <Flex className="space-x-2 lg:space-x-4">
          <IconArrowLeft
            className="text-primaryText cursor-pointer w-[10%] mt-[1px] lg:mt-2"
            onClick={handleBack}
          />
          <Text className="text-[18px] lg:text-[26px] font-semibold text-primaryText w-full">
            Back to Dashboard
          </Text>
        </Flex>
      </Box>
      <Box className="flex flex-col justify-center items-center">
        <Text className="text-primaryText text-[18px] lg:text-[21px] font-semibold leading-9 ">
          {name}
        </Text>
        <Text
          className="text-[#383838CC] text-[15px] lg:text-[18px] font-normal leading-9"
          dangerouslySetInnerHTML={{
            __html: DOMPurify.sanitize(description),
          }}
        />
      </Box>
      <Box className="mt-4 xl:mt-2 flex  flex-col lg:flex-row justify-center items-start lg:items-center lg:space-x-10 space-y-1 lg:space-y-0">
        <Box className="flex space-x-2">
          <IconChecks className="text-primary w-[16px] " stroke={2} />
          <Text className="text-[15px]  font-medium text-[#383838]">
            {attemptsOfQuiz} Allowed Attempts
          </Text>
        </Box>
        <Box className="flex space-x-2">
          <Points />
          <Text className="text-[15px] font-medium text-[#383838]">
            {questions.length} points
          </Text>
        </Box>
        <Box className="flex space-x-2">
          <IconReportSearch className="text-primary w-[16px] " stroke={2} />
          <Text className="text-[15px] font-medium text-[#383838]">
            {questions.length} Questions
          </Text>
        </Box>
      </Box>
    </Box>
  );
};

export default Header;
