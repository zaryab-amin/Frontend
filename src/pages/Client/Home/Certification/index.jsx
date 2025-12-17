import CourseAnalyticsImage from "../../../../assets/courseAnalytics.png";
import Course from "../../../../assets/courseImage.png";
import Quiz from "../../../../assets/quizImage.png";
import Certificate from "../../../../assets/certificateImage.png";
import { StatsCard } from "../../../../components/CustomStats";
import { Card } from "@mantine/core";
import CertificateTable from "./components/certificateTable";
import { useQuery } from "@tanstack/react-query";
import { api } from "../../../../config/api";
import { API_URL } from "../../../../config";
import { useState } from "react";

const CertifcateAnalytics = () => {
  const { data: courseStats } = useQuery({
    queryKey: ["userReportStats"],
    queryFn: async () => {
      try {
        const res = await api.get(`${API_URL}/course/stats`);
        console.log("res---------->", res?.data);
        return res?.data;
      } catch (error) {
        console.error("Error fetching report stats:", error);
        return {};
      }
    },
    refetchOnWindowFocus: false,
  });
  const data = [
    {
      title: "Total spent on courses",
      value: `$ ${courseStats?.totalSpent?.toLocaleString() || "0"}`,
      description: "You spent ($300 last month)",
      img: CourseAnalyticsImage,
    },
  ];

  const dataStats = [
    {
      label: "Enrolled Courses",
      value: courseStats?.enrolledCourses || 0,
      image: Course,
    },
    {
      label: "In Progress",
      value: courseStats?.inProgressCourses || 0,
      image: Quiz,
    },
    {
      label: "Certificates",
      value: courseStats?.certificatesEarned || 0,
      image: Certificate,
    },
  ];

  return (
    <>
      <StatsCard data={data} dataStats={dataStats} />
      <div className="px-10">
        <Card className="mt-3 bg-white bg-opacity-[45%] border border-cardBorder rounded-2xl  p-3">
          <CertificateTable showSearch={true} />
        </Card>
      </div>
    </>
  );
};

export default CertifcateAnalytics;
