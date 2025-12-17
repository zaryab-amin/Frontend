import { useEffect, useRef, useMemo } from "react";
import Highcharts from "highcharts";
import { Box, Text } from "@mantine/core";
import { DatePickerInput } from '@mantine/dates';

const QuizAttemptsChart = ({
  title = "Quiz Attempts",
  dateRange,
  data = [],
  onDateRangeChange,
}) => {
  const chartRef = useRef(null);

  const total = useMemo(() => {
    return data.reduce((sum, item) => sum + item.count, 0);
  }, [data]);

  useEffect(() => {
    if (chartRef.current) {
      const chartData = data.map((item) => ({
        name: item.month,
        y: item.count,
      }));

      Highcharts.chart(chartRef.current, {
        chart: {
          type: "column",
          height: 300,
          backgroundColor: "transparent",
          style: {
            fontFamily: "inherit",
          },
          spacing: [20, 0, 10, 0],
        },
        title: {
          text: undefined,
        },
        xAxis: {
          categories: data.map((item) => item.month.substring(0, 3)),
          lineColor: "transparent",
          tickLength: 0,
          lineWidth: 0,
          labels: {
            style: {
              color: "#868E96",
              fontSize: "12px",
              fontWeight: "400",
            },
            y: 20,
            padding: 10,
          },
        },
        yAxis: {
          title: {
            text: null,
          },
          gridLineWidth: 1,
          gridLineColor: "#4A506833",
          gridLineDashStyle: "dash",
          labels: {
            style: {
              color: "#868E96",
              fontSize: "12px",
            },
            formatter: function () {
              return this.value === 0
                ? "0"
                : this.value >= 1000
                  ? this.value / 1000 + "K"
                  : this.value;
            },
            x: -10,
          },
          max: Math.max(...data.map((item) => item.count)) * 1.2 || 100,
          lineWidth: 0,
          minPadding: 0.2,
          maxPadding: 0.2,
        },
        series: [
          {
            name: "Attempts",
            data: chartData,
            color: "#427A8A",
            borderRadius: 12,
          },
        ],
        legend: {
          enabled: false,
        },
        credits: {
          enabled: false,
        },
        tooltip: {
          headerFormat: "",
          pointFormat: "{point.y:,.0f} attempts",
          backgroundColor: "#fff",
          borderWidth: 0,
          shadow: true,
          style: {
            fontSize: "12px",
          },
        },
        plotOptions: {
          column: {
            borderWidth: 0,
            pointPadding: 0.3,
            groupPadding: 0.15,
            states: {
              hover: {
                brightness: 0.1,
              },
            },
            minPointLength: 3,
          },
        },
      });
    }
  }, [data]);

  return (
    <Box className="bg-card rounded-2xl p-6 shadow-sm">
      <div className="flex justify-between items-start mb-8">
        <div>
          <Text className="text-[19px] font-semibold text-[#383838]">
            {title}
          </Text>
          <Text className="text-primary text-[38px] font-semibold mt-1">
            {total.toLocaleString()}
          </Text>
        </div>
        <DatePickerInput
          type="range"
          valueFormat="YYYY MMM DD"
          miw={200}
          styles={(theme) => ({
            input: {
              border: "1px solid #A9A9A966",
              borderRadius: "10px",
              minHeight: "36px",
              background: "#FFFFFFB2",
              fontSize: "14px",
              color: "#383838",
              "&:hover": {
                borderColor: theme.colors.violet[5],
              },
            },
          })}
          placeholder="Pick dates range"
          value={dateRange}
          onChange={onDateRangeChange}
        />
      </div>
      <div ref={chartRef} className="min-h-[300px]" />
    </Box>
  );
};

export default QuizAttemptsChart;
