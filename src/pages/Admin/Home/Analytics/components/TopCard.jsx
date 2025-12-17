import { useState } from "react";
import {
  Card,
  Group,
  Text,
  Menu,
  Button,
  Image,
  Center,
  Loader,
} from "@mantine/core";
import { IconDotsVertical } from "@tabler/icons-react";
import { getRandomPlaceholderImage } from "../../../../../utils/randomPlaceholderImage";
import { useQuery } from "@tanstack/react-query";
import { api } from "../../../../../config/api";
import { API_URL } from "../../../../../config";
import { useAcademyStore } from "../../../../../store/useStore";

const TopCard = () => {
  const [selectedCategory, setSelectedCategory] = useState("Courses");
  const { user } = useAcademyStore();

  const { data: topSalesData, isLoading } = useQuery({
    queryKey: ["topSales"],
    queryFn: async () => {
      try {
        const response = await api.get(`${API_URL}/adminAnalytics/topSales`);
        return response.data.data;
      } catch (error) {
        console.error("Error fetching top sales data:", error);
        return { topCourses: [], topQuizzes: [] };
      }
    },
    enabled: !!user,
    refetchOnWindowFocus: false,
  });

  const dataToDisplay =
    selectedCategory === "Courses"
      ? topSalesData?.topCourses || []
      : topSalesData?.topQuizzes || [];

  return (
    <Card
      mah={445}
      className="bg-[var(--bgGrey)] rounded-2xl p-6 h-full"
    >
      <div className="flex justify-between">
        <Text className="text-[19px] text-white font-semibold">
          {selectedCategory === "Courses" ? "Top Courses" : "Top Quizzes"} by Revenue
        </Text>

        <Group spacing="xs">
          <Menu trigger="click" openDelay={100} closeDelay={400} withinPortal={false} >
            <Menu.Target>
              <Button
                variant="outline"
                size="sm"
                radius="md"
                color="gray"
                className="bg-opacity-70 bg-[#3a3a3a]"
                styles={{
                  root: {
                    borderColor: "#4b4b4b",
                    padding: "4px 6px",
                  },
                }}
              >
                <IconDotsVertical size={16} color="#d1d5db" />
              </Button>
            </Menu.Target>
            <Menu.Dropdown
              style={{ backgroundColor: "#3a3a3a", border: "1px solid #4b4b4b" }}
            >
              <Menu.Item
                style={{backgroundColor: selectedCategory === "Courses" ? "#6b7280" : "transparent", color:"white"}}
                onClick={() => setSelectedCategory("Courses")}
                data-active={selectedCategory === "Courses" || undefined}
              >
                Courses
              </Menu.Item>
              <Menu.Item
                onClick={() => setSelectedCategory("Quizzes")}
                data-active={selectedCategory === "Quizzes" || undefined}
                style={{backgroundColor: selectedCategory === "Quizzes" ? "#6b7280" : "transparent", color:"white"}}
              >
                Quizzes
              </Menu.Item>
            </Menu.Dropdown>
          </Menu>
        </Group>
      </div>

      <div className="flex flex-col gap-[15px] overflow-y-auto my-5 xl:pr-3">
        {isLoading ? (
          <Center>
            <Loader color="#d1d5db" size="sm" />
          </Center>
        ) : (
          dataToDisplay.map((item, index) => (
            <Group
              key={index}
              className="flex flex-row justify-between my-2 xl:my-0"
            >
              <Group>
                <div className="hidden md:block">
                  <Image
                    src={item.image}
                    fallbackSrc={getRandomPlaceholderImage().image}
                    className="w-10 h-10 rounded-[10px]"
                    style={{ filter: "brightness(1.2)" }}
                  />
                </div>
                <div>
                  <Text className="text-[15px] text-white font-semibold">
                    {item.name}
                  </Text>
                  <Text className="text-[13px] text-gray-300 font-medium">
                    {item.organizationName}
                  </Text>
                  <Text className="text-gray-400 font-normal text-[12px]">
                    {item.sales}
                  </Text>
                </div>
              </Group>
              <Text className="text-[15px] font-semibold text-gray-300">
                {item.amount}
              </Text>
            </Group>
          ))
        )}
      </div>
    </Card>
  );
};

export default TopCard;