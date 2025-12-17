import Course from "../../../../assets/courseImage.png";
import Quiz from "../../../../assets/quizImage.png";
import Certificate from "../../../../assets/certificateImage.png";
import StatCard from "./components/StatCards";
import DashboardCard from "./components/StatsOverviewCard";
import EarningsChart from "./components/Earning";
import TopCard from "./components/TopCard";
import AnalyticsTables from "./components/AnalyticsTable";
import { Card, Center, Loader } from "@mantine/core";
import { useQuery } from "@tanstack/react-query";
import { api } from "../../../../config/api";
import { API_URL } from "../../../../config";
import { useAcademyStore } from "../../../../store/useStore";

const AdminDashboard = () => {
  const { user } = useAcademyStore();

  const { data: revenueStats, isLoading: revenueLoading } = useQuery({
    queryKey: ["userRevenueStats"],
    queryFn: async () => {
      try {
        const res = await api.get(`${API_URL}/adminAnalytics/revenue-summary`);

        console.log(res.data.data);
        return res?.data.data;
      } catch (error) {
        console.error("Error fetching report stats:", error);
        return {};
      }
    },
    enabled: !!user,
    refetchOnWindowFocus: false,
  });

  const cardsData = [
    {
      image: Quiz,
      count: revenueStats?.content?.quizzes?.total || 0,
      title: "All Time Quiz Purchases",
    },
    {
      image: Certificate,
      count: revenueStats?.content?.users?.totalUsers - 1 || 0,
      title: "Paid Users",
      navigate: "/admin-users",
    },
  ];

  if (revenueLoading) {
    return (
      <Center style={{ height: "100vh", backgroundColor: "#1a1a1a" }}>
        <Loader color="white" />
      </Center>
    );
  }

  return (
    <div className="w-full py-4">
      <div className="grid grid-cols-1 xl:grid-cols-9 gap-4">
        <div className="col-span-1 xl:col-span-3">
          <DashboardCard
            title="Current month earnings"
            value={revenueStats?.revenue?.currentMonth?.formattedAmount}
            percentage={revenueStats?.revenue?.currentMonth?.percentageChange}
            chartData={revenueStats?.revenue?.dailyTrend}
          />
        </div>
        {cardsData.map((card, index) => (
          <div key={index} className="col-span-1 xl:col-span-2">
            <StatCard
              image={card.image}
              count={card.count}
              title={card.title}
              nav={card.navigate}
            />
          </div>
        ))}
      </div>
      <div className="flex flex-col xl:flex-row items-stretch space-y-4 xl:space-y-0 space-x-0 xl:space-x-4 py-5">
        <div className="w-full xl:w-[70%]">
          <EarningsChart />
        </div>
        <div className="w-full xl:w-[30%]">
          <TopCard />
        </div>
      </div>
      {/* <Card className="mt-8 bg-white xl:h-[calc(100%-175px)] bg-opacity-[45%] border border-cardBorder rounded-2xl p-3">
        <AnalyticsTables />
      </Card> */}
    </div>
  );
};

export default AdminDashboard;