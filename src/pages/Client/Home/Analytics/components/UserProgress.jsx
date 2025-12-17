import { useState } from "react";
import {
  Card,
  Avatar,
  Text,
  Group,
  Button,
  Menu,
  Center,
  Loader,
  Box,
} from "@mantine/core";
import Highcharts from "highcharts";
import HighchartsReact from "highcharts-react-official";
import { useAcademyStore } from "../../../../../store/useStore";
import { useQuery } from "@tanstack/react-query";
import { api } from "../../../../../config/api";
import { API_URL } from "../../../../../config";
import dayjs from "dayjs";
import { IconChevronDown } from "@tabler/icons-react";

export default function UserProgress() {
  // State to track the selected menu item
  const [selectedOption, setSelectedOption] = useState("Quizzes Stats");
  const [selectedFilter, setSelectedFilter] = useState("Weekly");

  const { user } = useAcademyStore();

  const { data: userStats, isFetching: isUserStatsFetching } = useQuery({
    queryKey: ["get-user-stats", selectedOption, selectedFilter],
    queryFn: async () => {
      try {
        const res = await api.get(
          `${API_URL}/stats/${
            selectedOption === "Quizzes Stats"
              ? "user-quiz-stats"
              : "user-course-stats"
          }?period=${selectedFilter?.toLowerCase()}`
        );
        const data = res?.data;
        console.log(data);
        return data;
      } catch {
        return [];
      }
    },
    refetchOnWindowFocus: false,
  });

  const formateDate = (dates) => {
    const formattedDate = dates?.map((date) => {
      return dayjs(date).format(
        selectedFilter?.toLowerCase() === "yearly" ? "MMM" : "MMM DD"
      );
    });
    return formattedDate;
  };

  const getDateRange = (dates) => {
    if (dates?.length) {
      const startDate = dayjs(dates[0]).format("MMM DD");
      const endDate = dayjs(dates[dates.length - 1]).format("MMM DD");
      return `${startDate} - ${endDate}`;
    }
    return "";
  };

  // Highcharts options
  const options = {
    chart: {
      type: "column",
      backgroundColor: "#1A1A1B",
      height: 200,
    },
    title: {
      text: null,
    },
    xAxis: {
      categories: formateDate(userStats?.data?.[0]) || [],
      title: {
        text: null,
      },
      labels: {
        style: {
          color: "#d1d5db",
        },
      },
    },
    yAxis: {
      min: 0,
      title: {
        text: null,
      },
      labels: {
        style: {
          color: "#d1d5db",
        },
      },
      tickInterval: 5,
    },
    series: [
      {
        name: `${selectedOption} (${selectedFilter})`,
        data: userStats?.data?.[1] || [],
        color: "#34BFA2", // Adjusted to match your green accent
      },
    ],
    plotOptions: {
      column: {
        borderRadius: 5,
        pointPadding: 0.2,
        groupPadding: 0.1,
      },
    },
    legend: {
      itemStyle: {
        color: "#d1d5db",
      },
    },
  };

  return (
    <Card className="h-full bg-[var(--bgGrey)] rounded-2xl px-[6%] py-6">
      {/* Top Section */}
      <Group position="apart" className="flex justify-between">
        <Text className="text-white text-[19px] font-semibold">
          {selectedOption}
        </Text>

        <Menu trigger="click" openDelay={100} closeDelay={400} withinPortal={false}>
          <Menu.Target>
            <Button
              variant="outline"
              size="xs"
              radius="md"
              color="gray"
              className="!text-white !bg-[#121416] hover:!bg-[#2a2a2a] border border-[#3a3a3a] rounded-xl transition-colors"
              styles={{
                root: {
                  borderColor: "#4b4b4b",
                },
              }}
            >
              •••
            </Button>
          </Menu.Target>
          <Menu.Dropdown
            style={{ backgroundColor: "#3a3a3a" ,border: "1px solid #4b4b4b" }}
          >
            <Menu.Item
              style={{backgroundColor: selectedOption === "Courses Stats" ? "#6b7280" : "transparent", color:"white"}}
              onClick={() => setSelectedOption("Courses Stats")}

            >
              Courses Stats
            </Menu.Item>
            <Menu.Item
              style={{backgroundColor: selectedOption === "Quizzes Stats" ? "#6b7280" : "transparent", color:"white"}}
              onClick={() => setSelectedOption("Quizzes Stats")}
              // className={
              //   selectedOption === "Quizzes Stats" ? "bg-[#3a3a3a]" : ""
              // }
            >
              Quizzes Stats
            </Menu.Item>
          </Menu.Dropdown>
        </Menu>
      </Group>

      {/* Profile Section */}
      <Group mt="md" className="flex flex-col justify-center items-center my-6">
        <Box className="p-4 border-[1px] border-[#34BFA2] rounded-full">
          <Avatar src={user?.avatar} size={80} className="mb-2" />
        </Box>
        <div className="flex flex-col items-center">
          <Text className="text-[20px] font-bold text-white leading-7">
            {user?.name}
          </Text>
          <Text className="text-[14px] text-gray-300">Basic member</Text>
        </div>
      </Group>

      {/* Stats */}
      <Card padding="sm" className="rounded-xl mt-4 bg-[var(--bgGrey)] w-full" radius="md">
        <Group className="flex justify-between">
          <div>
            <Text className="text-lg font-semibold text-white">
              {userStats?.totals?.allTime}
            </Text>
            <Text className="text-[14px] text-gray-300">
              {selectedOption === "Quizzes Stats"
                ? "Quizzes Submitted"
                : "Courses Completed"}
            </Text>
          </div>
          <Menu trigger="click">
            <Menu.Target>
              <Button
                variant="outline"
                size="xs"
                radius="md"
                styles={{
                  root: {
                    borderColor: "#4b4b4b",
                    padding: "4px 16px",
                    backgroundColor: "#1A1A1B",
                    color: "white",
                    "&:hover": {
                      backgroundColor: "#3a3a3a",
                    },
                  },
                }}
              >
                <div className="flex space-x-2 items-center">
                  <Text className="text-gray-300 text-[13px]">
                    {selectedFilter}
                  </Text>{" "}
                  <IconChevronDown className="text-gray-300 w-5" />
                </div>
              </Button>
            </Menu.Target>
            <Menu.Dropdown className="text-white"
              // styles={{
              //   dropdown: {
              //     backgroundColor: "#1A1A1B",
              //     border: "1px solid #4b4b4b",
              //   },
              //   item: {
              //     color: "white",
              //     "&[data-hovered]": {
              //       backgroundColor: "#3a3a3a",
              //     },
              //     "&[data-selected]": {
              //       backgroundColor: "#3a3a3a",
              //     },
              //   },
              // }}
              style={{ backgroundColor: "#3a3a3a" ,border: "1px solid #4b4b4b" }}

            >
              <Menu.Item
                style={{backgroundColor: selectedFilter === "Daily" ? "#6b7280" : "transparent", color:"white"}}
                onClick={() => setSelectedFilter("Daily")}
                data-active={selectedFilter === "Daily" || undefined}
              
              >
                Daily
              </Menu.Item>
              <Menu.Item
                style={{backgroundColor: selectedFilter === "Weekly" ? "#6b7280" : "transparent", color:"white"}}
                onClick={() => setSelectedFilter("Weekly")}
                data-active={selectedFilter === "Weekly" || undefined}
              >
                Weekly
              </Menu.Item>
              <Menu.Item
                style={{backgroundColor: selectedFilter === "Yearly" ? "red" : "transparent", color:"white"}}
                onClick={() => setSelectedFilter("Yearly")}
                data-active={selectedFilter === "Yearly" || undefined}

             >
                Yearly
              </Menu.Item>
            </Menu.Dropdown>
          </Menu>
        </Group>

        <div className="mt-4">
          {isUserStatsFetching ? (
            <Center style={{ height: "100%", backgroundColor: "#1A1A1B" }}>
              <Loader color="white" />
            </Center>
          ) : (
            <HighchartsReact highcharts={Highcharts} options={options} />
          )}
        </div>
      </Card>
    </Card>
  );
}