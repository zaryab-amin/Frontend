import { useMemo, useState } from "react";
import {
  Card,
  Text,
  Group,
  SegmentedControl,
  Center,
  Loader,
} from "@mantine/core";
import Highcharts from "highcharts";
import HighchartsReact from "highcharts-react-official";
import { useQuery } from "@tanstack/react-query";
import { api } from "../../../../../config/api";
import { API_URL } from "../../../../../config";
import { useAcademyStore } from "../../../../../store/useStore";
import CustomSegmentedControl from "../../../../../components/CustomSegmentedControl";

const EarningsChart = () => {
  const { user } = useAcademyStore();

  const [period, setPeriod] = useState("monthly");

  const { data: chartStateData, isLoading } = useQuery({
    queryKey: ["earnings", period],
    queryFn: async () => {
      try {
        const response = await api.get(`${API_URL}/adminAnalytics/earning`, {
          params: { period },
        });
        return response.data.data;
      } catch (error) {
        console.error("Error fetching earnings data:", error);
        return { chartData: [], formattedTotalEarnings: "$0" };
      }
    },
    enabled: !!user,
    refetchOnWindowFocus: false,
  });

  const handleSegmentChange = (value) => {
      setPeriod(value);
  };

  const processedData = useMemo(() => {
    const data = chartStateData?.chartData || [];
    return {
      dates: data.map((item) => item.label),
      courseData: data.map((item) => item.courses),
      quizData: data.map((item) => item.quizzes),
    };
  }, [chartStateData]);

  const options = {
    chart: {
      type: "column",
      backgroundColor: "transparent",
      height: 300,
    },
    title: { text: "" },
    xAxis: {
      categories: processedData.dates,
      crosshair: true,
      labels: {
        style: { fontSize: "14px", color: "#d1d5db" }, // Light gray for labels
      },
      lineWidth: 0,
    },
    yAxis: {
      min: 0,
      title: { text: "" },
      gridLineColor: "#4b4b4b33", // Darker grid line with opacity
      labels: {
        style: { fontSize: "12px", color: "#d1d5db" }, // Light gray for labels
        formatter: function () {
          return "$" + this.value;
        },
      },
    },
    tooltip: {
      headerFormat: '<span style="font-size:10px">{point.key}</span><table>',
      pointFormat:
        '<tr><td style="color:{series.color};padding:0">{series.name}: </td>' +
        '<td style="padding:0"><b>${point.y:,.0f}</b></td></tr>',
      footerFormat: "</table>",
      shared: true,
      useHTML: true,
      backgroundColor: "#1A1A1B",
      style: {
        color: "#d1d5db",
      },
    },
    plotOptions: {
      column: {
        pointPadding: 0.1,
        groupPadding: 0.1,
        borderWidth: 0,
        borderRadius: 8,
      },
    },
    series: [
      {
        name: "Courses",
        data: processedData.courseData,
        color: "#427A8A",
      },
      {
        name: "Quizzes",
        data: processedData.quizData,
        color: "#427A8A",
      },
    ],
    legend: {
      align: "right",
      verticalAlign: "top",
      x: 0,
      y: -20,
      floating: true,
      layout: "horizontal",
      itemStyle: {
        fontWeight: "500",
        fontSize: "14px",
        color: "#d1d5db",
      },
      itemHoverStyle: {
        color: "#ffffff",
      },
      itemHiddenStyle: {
        color: "#6b7280",
      },
      symbolRadius: 5,
    },
    credits: { enabled: false },
  };

  return (
    <Card
      className="bg-[var(--bgGrey)] rounded-2xl p-6"
    >
      <div className="flex flex-col xl:flex-row justify-between mb-5">
        <div>
          <Text className="text-white text-xl font-semibold">
            Total Earnings
          </Text>
          <Text className="!text-[var(--primaryBlue)] font-semibold text-[32px]">
            {chartStateData?.formattedTotalEarnings || "$0"}
          </Text>
        </div>
        <div className="mt-3">
          <CustomSegmentedControl
            options={[
                { label: "Weekly", value: "weekly" },
                { label: "Monthly", value: "monthly" },
                { label: "Yearly", value: "yearly" },
            ]}
            value={period}
            onChange={handleSegmentChange}
          />
        </div>

      </div>

      {isLoading ? (
        <Center style={{ height: "300px" }}>
          <Loader color="#d1d5db" />
        </Center>
      ) : (
        <HighchartsReact
          highcharts={Highcharts}
          options={{
            ...options,
            xAxis: { ...options.xAxis, categories: processedData.dates },
            series: [
              {
                name: "Courses",
                data: processedData.courseData,
                color: "#427A8A",
              },
              {
                name: "Quizzes",
                data: processedData.quizData,
                color: "#427A8A",
              },
            ],
          }}
        />
      )}
    </Card>
  );
};

export default EarningsChart;