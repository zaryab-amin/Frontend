import { Box, Button, Flex, Image, Text } from "@mantine/core";
import AcademyLogo from "../../../../../assets/Logo.png";
import Exam from "../../../../../assets/examImage.png";
import IconBlueTick from "../../../../../assets/assets/IconBlueTick.svg";
import IconRadio from "../../../../../assets/assets/IconRadio.svg";
import IconReportSearch from "../../../../../assets/assets/IconReportSearch.svg";
import {
  IconDeviceIpadHorizontalQuestion,
  IconCertificate,
} from "@tabler/icons-react";
import DOMPurify from "dompurify";

const ExamIntroPage = ({ userData, examData, examDetails, setStartExam }) => {

  const getIcon = (iconType) => {
    switch (iconType) {
      case "attempts":
        return <Image w={20} src={IconBlueTick} />;
      case "points":
        return <Image w={20} src={IconRadio} />;
      case "questions":
        return <Image w={20} src={IconReportSearch} />;
      case "certificate":
        return <IconCertificate stroke={2} size={20} className="text-[#7c3aed]" />;
      default:
        return (
          <IconDeviceIpadHorizontalQuestion
            stroke={2}
            size={20}
            className="text-[#7c3aed]"
          />
        );
    }
  };

  return (
    <Box className="w-full h-full md:h-screen flex flex-col bg-[#1e1e1e] text-white">
      {/* Sticky header section */}
      <Box
        className="p-8 md:p-4 flex flex-col justify-center w-full mb-8 md:mb-0 rounded-t-[22px] border border-[#3a3a3a] 
        bg-[#2a2a2a] bg-no-repeat bg-cover"
        style={{ position: "sticky", top: 0, zIndex: 10 }}
      >
        <Box className="space-y-5 my-8">
          <Flex align="center">
            <Image src={AcademyLogo} className="w-32" />
          </Flex>
          <Box className="flex flex-col items-center justify-center text-center">
            <Text className="text-white text-[22px] leading-9 font-semibold">
              {examData.title}
            </Text>
            <Text
              className="text-gray-400 text-[16px] leading-5 font-normal mt-2"
              dangerouslySetInnerHTML={{
                __html: DOMPurify.sanitize(examData.description),
              }}
            />
          </Box>
        </Box>
      </Box>

      {/* Exam intro content */}
      <Box className="w-full flex flex-col justify-center items-center space-y-7 p-8 lg:p-0">
        <Image src={Exam} className="w-40 md:w-80 h-64" />
        <Text className="text-white font-bold text-lg lg:text-2xl">
          Ready For Quiz
        </Text>
        <Text className="text-gray-400 text-sm lg:text-lg leading-5 font-medium text-center max-w-2xl">
          {examDetails.introText}
        </Text>

        <Flex className="flex-col lg:flex-row justify-center items-center space-y-6 lg:space-y-0 lg:space-x-6">
          {examDetails.features.map((feature) => (
            <Flex className="space-x-2" align="center" key={feature.key}>
              {getIcon(feature.iconType)}
              <Text className="text-white font-semibold text-sm lg:text-base">
                {feature.text}
              </Text>
            </Flex>
          ))}
        </Flex>

        <Button
          onClick={() => setStartExam(true)}
          radius="md"
          className="bg-[#427A8A] text-white font-semibold transition-colors"
        >
          Start Test
        </Button>
      </Box>
    </Box>
  );
};

export default ExamIntroPage;
