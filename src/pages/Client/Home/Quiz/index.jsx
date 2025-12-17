import CourseAnalyticsImage from "../../../../assets/courseAnalytics.png";
import Course from "../../../../assets/courseImage.png";
import Quiz from "../../../../assets/quizImage.png";
import Certificate from "../../../../assets/certificateImage.png";
import { StatsCard } from "../../../../components/CustomStats";
import QuizTable from "./components/QuizTable";
import { Card } from "@mantine/core";
import { useQuery } from "@tanstack/react-query";
import { api } from "../../../../config/api";
import { API_URL } from "../../../../config";
import { useState } from "react";

const QuizAnalytics = () => {
  const [activePage, setActivePage] = useState(1);
  const [reportFilter, setReportFilter] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");

  const { data: reportStats } = useQuery({
    queryKey: ["userReportStats"],
    queryFn: async () => {
      try {
        const res = await api.get(`${API_URL}/report/user-report-stats`);
        return res?.data;
      } catch (error) {
        console.error("Error fetching report stats:", error);
        return {};
      }
    },
    refetchOnWindowFocus: false,
  });

  const { data: reports, isFetching: isReportsFetching } = useQuery({
    queryKey: ["userReports", activePage, reportFilter, searchQuery],
    queryFn: async () => {
      try {
        const res = await api.get(
          `${API_URL}/report/user-report-attempts?page=${activePage}&status=${reportFilter}`
        );
        return res?.data;
      } catch (error) {
        console.error("Error fetching reports:", error);
        return [];
      }
    },
    refetchOnWindowFocus: false,
  });

  const dataStats = [
    {
      label: "Total Quiz Attempts",
      value: reportStats?.totalReports || 0,
      image: Course,
    },
    {
      label: "Pass",
      value: reportStats?.passedReports || 0,
      image: Quiz,
    },
    {
      label: "Fail",
      value: reportStats?.failedReports || 0,
      image: Certificate,
    },
  ];

  const data = [
    {
      title: "Total Spent On Quizzes",
      value: `$ ${reportStats?.totalAmountSpent?.toLocaleString() || "0"}`,
      img: CourseAnalyticsImage,
    },
  ];

  return (
    <>
      <StatsCard data={data} dataStats={dataStats} />
      <div className="px-10">
        <Card
          className="mt-3 bg-[var(--bgGrey)] border border-[#4b4b4b] rounded-2xl p-3 text-white shadow-md"
          radius="md"
        >
          <QuizTable
            setActivePage={setActivePage}
            activePage={activePage}
            setReportFilter={setReportFilter}
            reportFilter={reportFilter}
            data={reports?.data}
            metaData={reports?.meta}
            isReportsFetching={isReportsFetching}
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
          />
        </Card>
      </div>
    </>
  );
};

export default QuizAnalytics;
