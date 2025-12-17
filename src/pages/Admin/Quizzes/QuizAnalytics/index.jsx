import { Alert, Box, Card, Center, Loader, Text } from "@mantine/core";
import Header from "./components/Header";
import { StatCard } from "./components/StatsCard";
import TotalAttempts from "../../../../assets/TotalAttempts.png";
import MedianScore from "../../../../assets/MedianScore.png";
import AverageScore from "../../../../assets/AverageScore.png";
import AverageTime from "../../../../assets/AverageTime.png";
import QuizAttemptsChart from "./components/QuizAttemptChart";
import ResultStatusChart from "./components/ResultStatusChart";
import QuizAnalyticsTables from "./components/QuizAnalyticsTable";
import { useState } from "react";
import { useParams } from "react-router-dom";
import { useQueries } from "@tanstack/react-query";
import { API_URL } from "../../../../config";
import { api } from "../../../../config/api";

const AdminQuizAnalytics = () => {
  const [quizAttemptDateRange, setQuizAttemptDateRange] = useState([
    null,
    null,
  ]);
  const [_quizAttemptDateRange, _setQuizAttemptDateRange] = useState([
    null,
    null,
  ]);
  const [resultStatsDateRange, setResultStatsDateRange] = useState([
    null,
    null,
  ]);
  const [_resultStatsDateRange, _setResultStatsDateRange] = useState([
    null,
    null,
  ]);

  const { id } = useParams();

  const results = useQueries({
    queries: [
      {
        queryKey: ["quiz", id],
        queryFn: async () => {
          let url = `${API_URL}/quiz/${id}`;
          const res = await api.get(url);
          const data = res?.data?.data;
          return data;
        },
        refetchOnWindowFocus: false,
        enabled: Boolean(id),
      },
      {
        queryKey: ["quiz-stats", id],
        queryFn: async () => {
          const response = await api.get(
            `${API_URL}/analytics/get-quiz-stats/${id}`
          );

          const data = await response.data.data;
          return data;
        },
        refetchOnWindowFocus: false,
        enabled: Boolean(id),
      },
      {
        queryKey: ["quiz-attempts", id, _quizAttemptDateRange],
        queryFn: async () => {
          const response = await api.get(
            `${API_URL}/analytics/get-quiz-attempts/${id}?startDate=${
              _quizAttemptDateRange[0] || ""
            }&endDate=${_quizAttemptDateRange[1] || ""}`
          );

          const data = await response.data.data;
          return data;
        },
        refetchOnWindowFocus: false,
        enabled: Boolean(id),
      },
      {
        queryKey: ["quiz-pass-ratio", id, _resultStatsDateRange],
        queryFn: async () => {
          const response = await api.get(
            `${API_URL}/analytics/get-quiz-pie-chart/${id}?startDate=${
              _resultStatsDateRange[0] || ""
            }&endDate=${_resultStatsDateRange[1] || ""}`
          );

          const data = await response.data.data;
          return data;
        },
        refetchOnWindowFocus: false,
        enabled: Boolean(id),
      },
      {
        queryKey: ["cohort-stats", id],
        queryFn: async () => {
          const response = await api.get(
            `${API_URL}/analytics/get-quiz-cohort-stats/${id}`
          );

          const data = await response.data.data;
          return data;
        },
        refetchOnWindowFocus: false,
        enabled: Boolean(id),
      },
      {
        queryKey: ["quiz-reports", id],
        queryFn: async () => {
          const response = await api.get(
            `${API_URL}/analytics/get-quiz-reports/${id}`
          );

          const data = await response.data.data;
          return data;
        },
        refetchOnWindowFocus: false,
        enabled: Boolean(id),
      },
      {
        queryKey: ["invites", id],
        queryFn: async () => {
          const response = await api.get(`${API_URL}/invites/${id}`);
          const data = await response.data.data;
          return data;
        },
        refetchOnWindowFocus: false,
        enabled: Boolean(id),
      },
    ],
  });

  const [
    quizQuery,
    statsQuery,
    attemptQuizzesQuery,
    passingRatioQuery,
    cohortStatsQuery,
    reportsQuery,
    invitesQuery,
  ] = results;

  const { data: quiz, isLoading: isQuizLoading, error: quizError } = quizQuery;
  const {
    data: stats,
    isLoading: isStatsLoading,
    error: statsError,
  } = statsQuery;

  const {
    data: attempts,
    isLoading: isAttemptsLoading,
    error: attemptsError,
  } = attemptQuizzesQuery;

  const {
    data: passingRatio,
    isLoading: isPassingRatioLoading,
    error: passingRatioError,
  } = passingRatioQuery;

  const {
    data: cohortData,
    isLoading: isCohortLoading,
    error: cohortError,
  } = cohortStatsQuery;
  const {
    data: report,
    isLoading: isReportLoading,
    error: reportError,
  } = reportsQuery;
  const {
    data: invites,
    isLoading: isInviteLoading,
    error: inviteError,
  } = invitesQuery;

  const isLoading =
    isQuizLoading ||
    isStatsLoading ||
    isAttemptsLoading ||
    isPassingRatioLoading ||
    isCohortLoading ||
    isReportLoading ||
    isInviteLoading;
  const hasError =
    quizError ||
    statsError ||
    attemptsError ||
    passingRatioError ||
    cohortError ||
    reportError ||
    inviteError;

  if (hasError) {
    return (
      <Alert variant="destructive" className="m-4">
        <Text>
          {quizError?.message ||
            statsError?.message ||
            "An error occurred while fetching quiz data"}
        </Text>
      </Alert>
    );
  }

  const onAttemptDateChange = (val) => {
    setQuizAttemptDateRange(val);
    if (val[0] && val[1]) {
      _setQuizAttemptDateRange(val);
    }
    if (!val[0] && !val[1]) {
      _setQuizAttemptDateRange(val);
    }
  };

  const onResultDateChange = (val) => {
    setResultStatsDateRange(val);
    if (val[0] && val[1]) {
      _setResultStatsDateRange(val);
    }
    if (!val[0] && !val[1]) {
      _setResultStatsDateRange(val);
    }
  };

  return (
    <Box className="w-full h-full md:h-screen flex flex-col">
      {isLoading ? (
        <Center style={{ height: "100%" }}>
          <Loader />
        </Center>
      ) : (
        <>
          <Header quiz={quiz} />
          <Box className="py-8 md:py-4 px-8 md:px-[10%]  w-full h-screen overflow-y-auto">
            <div className="flex flex-col md:flex-row flex-wrap gap-4 w-full">
              <div className="w-full md:w-[calc(50%-8px)] xl:w-[calc(25%-12px)]">
                <StatCard
                  title="Total Attempts"
                  value={stats?.totalAttempts}
                  icon={TotalAttempts}
                  color="violet"
                />
              </div>
              <div className="w-full md:w-[calc(50%-8px)] xl:w-[calc(25%-12px)]">
                <StatCard
                  title="Average Time"
                  value={stats?.averageTimeTaken}
                  icon={AverageTime}
                />
              </div>
              <div className="w-full md:w-[calc(50%-8px)] xl:w-[calc(25%-12px)]">
                <StatCard
                  title="Average Score"
                  value={stats?.averageScore}
                  icon={AverageScore}
                />
              </div>
              <div className="w-full md:w-[calc(50%-8px)] xl:w-[calc(25%-12px)]">
                <StatCard
                  title="Median Score"
                  value={stats?.medianScore}
                  icon={MedianScore}
                />
              </div>
            </div>
            <Box className="my-4">
              <div className="flex flex-col lg:flex-row gap-4 w-full">
                <div className="w-full lg:w-[calc(66.666%-8px)] transition-all duration-300 ease-in-out">
                  <QuizAttemptsChart
                    title="Quiz Attempts"
                    total="425"
                    dateRange={quizAttemptDateRange}
                    data={attempts}
                    onDateRangeChange={onAttemptDateChange}
                  />
                </div>

                <div className="w-full lg:w-[calc(33.333%-8px)] transition-all duration-300 ease-in-out">
                  <ResultStatusChart
                    title="Result Status"
                    dateRange={resultStatsDateRange}
                    passingRate={(
                      (passingRatio?.passedAttempts /
                        passingRatio?.totalAttempts) *
                        100 || 0
                    ).toFixed(2)}
                    passedStudents={passingRatio?.passedAttempts}
                    failedStudents={passingRatio?.failedAttempts}
                    onDateRangeChange={onResultDateChange}
                  />
                </div>
              </div>
            </Box>
            <Card className="mt-8 bg-white  bg-opacity-[45%] border border-cardBorder rounded-2xl p-3">
              <QuizAnalyticsTables
                cohortData={cohortData}
                // report={report}
                id={id}
                invites={invites}
              />
            </Card>
          </Box>
        </>
      )}
    </Box>
  );
};

export default AdminQuizAnalytics;
