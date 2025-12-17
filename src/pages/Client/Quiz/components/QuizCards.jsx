import { Card, Text, Group, Button, Image, Box, Flex } from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";
import DOMPurify from "dompurify";
import QuizPurchaseModal from "./QuizPurchaseModal";
import { getRandomPlaceholderImage } from "../../../../utils/randomPlaceholderImage";
import IconRadio from "../../../../assets/assets/IconRadio.svg";
import IconReportSearch from "../../../../assets/assets/IconReportSearch.svg";
import IconBlueTick from "../../../../assets/assets/IconBlueTick.svg";
import IconTag from "../../../../assets/assets/IconTag.svg";
import { IconArrowNarrowRight, IconArrowRight } from "@tabler/icons-react";
import { IconCheck, IconPointFilled, IconListNumbers } from "@tabler/icons-react";


const QuizCards = ({
  purchased,
  quizType,
  title,
  description,
  attempts,
  points,
  questions,
  price,
  image,
  quizId,
  handleExam,
}) => {
  const [opened, { open, close }] = useDisclosure(false);
  return (
    <Card
      padding="lg"
      radius="md"
      className="bg-[var(--bgGrey)] h-full my-2"
    >
      <Box className="flex flex-col items-center lg:flex-row cursor-pointer">
        <Box className="flex flex-col lg:flex-row w-full space-x-4">
          <Image
            src={image}
            fallbackSrc={getRandomPlaceholderImage().image}
            alt="Course Image"
            h={100}
            radius="md"
            style={{ filter: "brightness(1.2)" }}
          />
          <Box
            align="flex-start"
            className="flex flex-col justify-between my-4 lg:my-0"
          >
            <Box className="space-y-5 lg:space-y-1">
              <Text
                className="text-white text-sm lg:text-lg font-semibold leading-5"
              >
                {title}
              </Text>
              <Text
                className="text-gray-300 text-[12px] lg:text-[14px] font-medium leading-4"
                dangerouslySetInnerHTML={{
                  __html: DOMPurify.sanitize(description),
                }}
              />
            </Box>

            <Box className="flex flex-col lg:flex-row space-x-0 lg:space-x-3 space-y-2 lg:space-y-0 xl:mt-2">
              <Flex gap={3} align={"center"}>
                {/* <Image src={IconBlueTick} style={{ filter: "brightness(2)" }} /> */}
                <IconCheck color="#427A8A"/>
                <Text className="text-[11px] lg:text-[13px] text-gray-400">
                  {attempts} Allowed Attempts
                </Text>
              </Flex>
              <Flex gap={3} align={"center"}>
                {/* <Image src={IconRadio} style={{ filter: "brightness(2)" }} /> */}
                <IconPointFilled color="#427A8A"/>
                <Text className="text-[11px] lg:text-[13px] text-gray-400">
                  {points} points
                </Text>
              </Flex>
              <Flex gap={3} align={"center"}>
                {/* <Image src={IconReportSearch} style={{ filter: "brightness(2)" }} /> */}
                <IconListNumbers color="#427A8A"/>
                <Text className="text-[11px] lg:text-[13px] text-gray-400">
                  {questions?.length} Questions
                </Text>
              </Flex>
            </Box>
          </Box>
        </Box>
        {quizType === "premium" && !purchased ? (
          <Box className="flex flex-col gap-2 justify-between lg:justify-normal lg:items-end w-full lg:w-[20%]">
            <Text className="!text-[var(--primaryBlue)] text-md lg:text-lg font-bold">
              ${price}
            </Text>
            <Button
              w={125}
              h={40}
              radius="md"
              leftSection={<Image src={IconTag} style={{ filter: "brightness(2)" }} />}
              onClick={open}
            >
              Buy Now
            </Button>
          </Box>
        ) : !purchased ? (
          <Box className="flex flex-col justify-between items-start lg:items-end w-full lg:w-[20%]">
            <Text className="text-[#427A8A] text-md lg:text-lg font-bold">
              ${price}
            </Text>
          </Box>
        ) : (
          <Box className="flex flex-col justify-between items-start lg:items-end w-full lg:w-[20%]">
            <Button
              h={40}
              radius="md"
              rightSection={<IconArrowRight size={20} color="#fff" />}
              onClick={handleExam}
            >
              Attempt quiz
            </Button>
          </Box>
        )}
      </Box>
      <QuizPurchaseModal opened={opened} close={close} quizId={quizId} darkMode={true} />
    </Card>
  );
};

export default QuizCards;