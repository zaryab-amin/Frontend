import { Box, Button, Flex, Group, Image, Text, TextInput } from "@mantine/core"
import {
  IconCheck,
  IconPlus,
  IconX,
} from "@tabler/icons-react"
import { useQuery } from "@tanstack/react-query"
import { API_URL } from "../../../../config";
import { api } from "../../../../config/api";
import { DataTable } from 'mantine-datatable';
import dayjs from 'dayjs';
import { useState } from "react";
import IconCalendar from "../../../../assets/assets/IconCalendar.svg"
import IconReportSearch from "../../../../assets/assets/IconReportSearch.svg"
import IconBlueTick from "../../../../assets/assets/IconBlueTick.svg"

const ExistingQuizzesTable = ({ onQuizSelect }) => {

  const [search, setSearch] = useState("")

  const {
    data: quizData,
    isFetching: isQuizFetching,
  } = useQuery({
    queryKey: ["get-quizzes", search],
    queryFn: async () => {
      try {
        const res = await api.get(
          `${API_URL}/quiz/getCreatedQuizzes?search=${search}`
        );
        const data = res?.data?.data;
        return data;
      } catch {
        return [];
      }
    },
    refetchOnWindowFocus: false,
  });

  const title = (_title) => (
    <Text weight={500} size="14px">
      {_title}
    </Text>
  );
  return (
    <Box mt="md" className="w-full">
      <Flex gap={10} align={"center"} justify={"flex-end"}>
        <TextInput
          w={"60%"}
          maw={300}
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search quiz by name..."
        />
        <Button size="sm" leftSection={<IconPlus />}>
          Add New Quiz
        </Button>
      </Flex>
      <DataTable
        fetching={isQuizFetching}
        minHeight="60px"
        mt="xl"
        records={quizData || []}
        style={{
          borderRadius: 5,
          minHeight: quizData?.length > 0 ? "0px" : "170px",
        }}
        styles={{
          header: {
            fontSize: 14,
            color: "#747474"
          }
        }}
        totalRecords={quizData?.length ?? 0}
        page={1}
        recordsPerPage={10}
        onPageChange={() => { }}
        columns={[
          {
            title: title("Quiz title"),
            width: 300,
            accessor: "name",
            render: (record) => (
              <Text py={20} size="14px" c={"#747474"} fw={500}>
                {record?.name}
              </Text>
            )
          },
          {
            accessor: "questions",
            title: title("Questions"),
            width: 200,
            render: (record) => (
              <Group py={20} gap={0} noWrap>
                <Image src={IconReportSearch} />
                <Text size="14px" c={"#747474"} fw={500}>
                  {record?.questions?.length} questions
                </Text>
              </Group>
            )
          },
          {
            title: title("Status"),
            accessor: "isPublished",
            width: 200,
            render: (record) => (
              <Group py={20} gap={0} noWrap>
                {record?.isPublished ?
                  <IconCheck color="#1FC3A1" /> :
                  <IconX color="#FF581F" />
                }
                <Text size="14px" c={"#747474"} fw={500}>
                  {record?.isPublished ? "Active" : "Inactive"}
                </ Text>
              </Group>
            )
          },
          {
            title: title("Attempt"),
            accessor: "attemptsOfQuiz",
            width: 200,
            render: (record) => (
              <Group py={20} gap={0} noWrap>
                <Image src={IconBlueTick} />
                <Text size="14px" c={"#747474"} fw={500}>
                  {record?.attemptsOfQuiz} allowed
                </Text>
              </Group>
            )
          },
          {
            title: title("Date"),
            accessor: "createdAt",
            width: 200,
            render: (record) => (
              <Group py={20} gap={5} noWrap>
                <Image src={IconCalendar} />
                <Text size="14px" c={"#747474"} fw={500}>
                  {dayjs(record?.createdAt).format("MMM DD, YYYY")}
                </ Text>
              </Group>
            )
          },
          {
            width: 170,
            title: title("Action"),
            accessor: "actions",
            textAlign: "center",
            render: (record) => (
              <Group py={20} gap={0} noWrap justify="center">
                <Button
                  variant="transparent"
                  c={"var(--primaryBlue)"}
                  onClick={() => onQuizSelect(record?._id)}

                >
                  Select
                </Button>
              </Group>
            ),
          },
        ]}
      />
    </Box >
  )
}

export default ExistingQuizzesTable;
