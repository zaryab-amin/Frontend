import React from "react";
import { Card, Text, Group } from "@mantine/core";
import Highcharts from "highcharts";
import HighchartsReact from "highcharts-react-official";

const DashboardCard = ({
  title,
  value,
  percentage,
  chartData,
  xCategories,
}) => {
  const processedChartData = chartData.map((item) => item.amount);
  const processedCategories = chartData.map((item) =>
    new Date(item.date).toLocaleDateString("en-US", { weekday: "short" })
  );
  const options = {
    chart: {
      type: "line",
      height: 100,
      width: 300,
      backgroundColor: "transparent",
      margin: [30, 20, 30, 20],
    },
    title: {
      text: "",
    },
    xAxis: {
      categories: xCategories || processedCategories,
      tickLength: 0,
      lineWidth: 0,
      gridLineWidth: 1,
      gridLineColor: "#4b4b4b33", // Darker grid line for contrast
      gridLineDashStyle: "dash",
      labels: {
        style: {
          color: "#d1d5db", // Light gray for labels
          fontSize: "12px",
        },
      },
    },
    yAxis: {
      gridLineColor: "transparent",
      title: {
        text: "",
      },
      labels: {
        enabled: false,
      },
    },
    series: [
      {
        name: "Revenue",
        data: processedChartData,
        color: "#00C48C",
        lineWidth: 2.5,
        marker: {
          enabled: true,
          radius: 6,
          fillColor: "#00C48C",
          lineWidth: 4,
          lineColor: "#1A1A1B", // Dark background-friendly outline
          states: {
            hover: {
              fillColor: "#00C48C",
              lineWidth: 6,
              lineColor: "#1a1a1a", // Darker border on hover
            },
          },
        },
      },
    ],
    credits: {
      enabled: false,
    },
    legend: {
      enabled: false,
    },
    tooltip: {
      enabled: true,
      backgroundColor: "#1A1A1B",
      style: {
        color: "#d1d5db",
      },
    },
  };

  return (
    <Card
      className="bg-[var(--bgGrey)] rounded-2xl px-6 flex flex-col xl:flex-row justify-center xl:justify-between xl:items-start"
    >
      <div className="w-[60%] h-full flex flex-col justify-center">
        <Text className="text-gray-300 text-[14px] font-normal">
          {title || "Current Month"}
        </Text>
        <Text className="font-semibold text-white text-2xl my-2">
          {value}
        </Text>
        <div className="flex space-x-1">
          <Text className="text-sm font-normal text-[#00C48C]">
            {percentage}%
          </Text>
          <Text className="text-sm font-normal text-gray-300">
            vs last month
          </Text>
        </div>
      </div>
      <div className="h-full w-full">
        <HighchartsReact highcharts={Highcharts} options={options} />
      </div>
    </Card>
  );
};

export default DashboardCard;