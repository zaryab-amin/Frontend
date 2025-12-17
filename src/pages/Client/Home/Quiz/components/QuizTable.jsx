import React, { useState } from "react";
import {
  Table,
  Badge,
  Group,
  Button,
  Pagination,
  Text,
  Image,
  Select,
  RingProgress,
  Center,
  Loader,
} from "@mantine/core";
import SearchInput from "../../../../../components/CustomSearchField";
import CustomSegmentedControl from "../../../../../components/CustomSegmentedControl";
import { View } from "../../../../../utils/SvgIcons";
import { useNavigate } from "react-router-dom";

export default function QuizTable({
  data = [],
  showSegmentControl = true,
  showPagination = true,
  columns = ["title", "score", "score", "result", "timeTaken", "actions"],
  activePage,
  setActivePage,
  reportFilter,
  setReportFilter,
  metaData,
  isReportsFetching,
  searchQuery,
  setSearchQuery,
}) {
  const navigate = useNavigate();
  const totalPages = Math.ceil(metaData?.total / metaData?.perPage);

  const handlePageChange = (page) => setActivePage(page);

  function getProgressColor(progress) {
    if (progress < 30) return "red";
    if (progress < 60) return "yellow";
    if (progress < 100) return "teal";
    return "green";
  }

  const handleView = (quiz) => {
    navigate(`/exam-result/${quiz?.report?._id}`);
  };

  const handleSegmentChange = (value) => {
    setReportFilter(value);
    setActivePage(1);
  };

  const rows = data?.map((quiz, index) => (
    <React.Fragment key={quiz._id || index}>
      <tr className="border-b border-[#3a3a3a] last:border-none hover:bg-[#383838] transition-all">
        {columns.includes("title") && (
          <td className="px-6 py-3">
            <Group>
              <Image src={quiz.icon} className="w-10 h-10" />
              <div>
                <Text
                fw={600}
                className="text-[15px] !text-white"
                >
                  {quiz?.name}
                </Text>
                <Text size="xs" className="text-gray-400">
                  {quiz?.questions?.length} Questions
                </Text>
              </div>
            </Group>
          </td>
        )}
        {columns.includes("score") && (
          <td className="px-4 py-3">
            <RingProgress
              sections={[
                {
                  value: quiz?.report?.scorePercentage,
                  color: getProgressColor(quiz?.report?.scorePercentage),
                },
              ]}
              size={60}
              thickness={5}
              label={
                <Text fw={500} size="11" ta="center" c="white">
                  {quiz?.report?.scorePercentage}%
                </Text>
              }
            />
          </td>
        )}
        {columns.includes("score") && (
          <td className="px-6 py-3">
            <Text size="sm" fw={500} className="text-[#b0b0b0]">
              {quiz?.report?.score} out of {quiz?.report?.totalScore}
            </Text>
          </td>
        )}
        {columns.includes("result") && (
          <td className="px-6 py-3">
            <Badge
              size="lg"
              className="rounded-3xl"
              style={{
                backgroundColor:
                  quiz?.report?.result === "Pass" ? "#299088" : "#FF5650",
                color: "#fff",
              }}
            >
              <Text size="xs">{quiz?.report?.result}</Text>
            </Badge>
          </td>
        )}
        {columns.includes("timeTaken") && (
          <td className="py-3 px-6">
            <Text size="sm" fw={500} className="text-[#b0b0b0]">
              {quiz?.report?.timeTaken}
            </Text>
          </td>
        )}
        {columns.includes("actions") && (
          <td className="px-6 py-3">
            <Group spacing={6}>
              <Button
                variant="subtle"
                color="gray"
                onClick={() => handleView(quiz)}
                style={{
                  backgroundColor: "#3a3a3a",
                  color: "white",
                  border: "1px solid #4b4b4b",
                }}
              >
                <View />
              </Button>
            </Group>
          </td>
        )}
      </tr>
    </React.Fragment>
  ));

  return (
    <div className="rounded-2xl p-2 lg:p-4 bg-[var(--bgGrey)] border border-[#4b4b4b]">
      <Group position="apart" mb="md" className="flex justify-between items-center">
        <div className="flex flex-col lg:flex-row space-y-2 lg:space-x-8">
          <h1 className="text-white text-[20px] font-bold mt-2">Your Quizzes</h1>

          {showSegmentControl && (
            <CustomSegmentedControl
              options={[
                { label: "All", value: "all" },
                { label: "Pass", value: "pass" },
                { label: "Fail", value: "fail" },
              ]}
              defaultValue="all"
              value={reportFilter}
              onChange={handleSegmentChange}
            />
          )}
        </div>
      </Group>

      <div className="overflow-auto w-full custom-scrollbar">
        {isReportsFetching ? (
          <Center style={{ height: "100%" }}>
            <Loader color="violet" />
          </Center>
        ) : (
          <Table
            verticalSpacing="sm"
            highlightOnHover
            className="w-full text-white"
            style={{ borderCollapse: "separate", borderSpacing: "0 10px" }}
          >
            <thead className="bg-[#3a3a3a]">
              <tr>
                {columns.map((column) => (
                  <th
                    key={column}
                    className="px-6 py-3 text-left text-[#b0b0b0] font-medium text-sm"
                  >
                    {column === "title"
                      ? "Quiz Name"
                      : column.charAt(0).toUpperCase() + column.slice(1)}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>{rows}</tbody>
          </Table>
        )}
      </div>

      {showPagination && (
        <Group
          position="apart"
          mt="md"
          className="flex justify-between items-center text-[#b0b0b0]"
        >
          <div className="flex items-center">
            <Text size="sm" ml="xs">Page</Text>
            <Select
              value={activePage.toString()}
              allowDeselect={false}
              onChange={(value) => handlePageChange(Number(value))}
              data={Array.from({ length: totalPages }, (_, i) => ({
                value: (i + 1).toString(),
                label: (i + 1).toString(),
              }))}
              className="w-[60px]"
              styles={{
                input: {
                  backgroundColor: "#3a3a3a",
                  color: "#fff",
                  border: "1px solid #4b4b4b",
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
            />
            <Text size="sm" ml="xs">of {totalPages}</Text>
          </div>

          <Pagination
            total={totalPages}
            page={activePage}
            onChange={handlePageChange}
            withEdges
            className="flex justify-center items-center"
            radius="md"
            styles={{
              control: {
                backgroundColor: "#3a3a3a",
                color: "white",
                border: "1px solid #4b4b4b",
                "&[data-active]": {
                  backgroundColor: "#427A8A",
                },
              },
            }}
          />
        </Group>
      )}
    </div>
  );
}
