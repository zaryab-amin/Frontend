import { useState } from "react";
import { Group, Button, Text } from "@mantine/core";
import CustomSegmentedControl from "../../../../../components/CustomSegmentedControl";
import QuizTable from "./QuizReportTable";
import { IconDownload } from "@tabler/icons-react";
import InviteReportsTable from "./InviteReportsTable";
import CohortTable from "./CohortTable";
import * as XLSX from "xlsx";

const QuizAnalyticsTables = ({
  cohortData,
  id,
  invites,
  onSegmentChange,
  showSegmentControl = true,
}) => {
  const [selectedCategory, setSelectedCategory] = useState("cohort");

  const handleSegmentChange = (value) => {
    setSelectedCategory(value);
    if (onSegmentChange) {
      onSegmentChange(value);
    }
  };

  const renderContent = () => {
    switch (selectedCategory) {
      case "cohort":
        return <CohortTable data={cohortData} />;
      case "reports":
        return <QuizTable id={id} />;
      case "invites":
        return <InviteReportsTable data={invites} />;
      default:
        return <CohortTable data={cohortData} />;
    }
  };

  const prepareDataForExport = () => {
    let dataToExport = [];
    let fileName = "";

    switch (selectedCategory) {
      case "cohort":
        console.log("cohort data------------>", cohortData);
        dataToExport = [
          {
            "Total Users": cohortData.totalUsers,
            "Lowest Score": cohortData.lowestScore,
            "Highest Score": cohortData.highestScore,
            "Average Score": cohortData.averageScore,
            "Median Score": cohortData.medianScore,
          },
        ];
        fileName = "Cohort_Stats";
        break;

      case "reports":
        dataToExport = report.map((item) => ({
          "User Name": item.userName,
          // Email: item.email,
          Score: `${parseFloat(item.score).toFixed(2)}%`,
          "Time Taken": item.timeTaken,
          Status: item.result,
          // "Completion Date": item.completionDate,
        }));
        fileName = "Quiz_Report";
        break;

      default:
        dataToExport = cohortData;
        fileName = "Quiz_Stats";
    }

    return { data: dataToExport, fileName };
  };

  const handleDownload = () => {
    try {
      const { data, fileName } = prepareDataForExport();

      // Create a new workbook and worksheet
      const wb = XLSX.utils.book_new();
      const ws = XLSX.utils.json_to_sheet(data);

      // Add the worksheet to the workbook
      XLSX.utils.book_append_sheet(wb, ws, "Sheet1");

      // Generate the file name with date
      const date = new Date().toISOString().split("T")[0];
      const fullFileName = `${fileName}_${date}.xlsx`;

      // Save the file
      XLSX.writeFile(wb, fullFileName);
    } catch (error) {
      console.error("Error downloading file:", error);
      // You might want to add proper error handling/notification here
    }
  };

  return (
    <div className="rounded-2xl">
      <Group position="apart" mb="md" className="flex justify-between">
        <Text className="font-bold text-lg text-primaryText">Quiz Stats</Text>
        {showSegmentControl && (
          <div className="mt-3">
            <CustomSegmentedControl
              options={[
                { label: "Cohort Stats", value: "cohort" },
                { label: "Quiz Report", value: "reports" },
                // { label: "Invites Report", value: "invites" },
              ]}
              value={selectedCategory}
              onChange={handleSegmentChange}
            />
          </div>
        )}
        <Button
          radius="md"
          leftSection={<IconDownload />}
          onClick={handleDownload}
        >
          Download
        </Button>
      </Group>
      {renderContent()}
    </div>
  );
};

export default QuizAnalyticsTables;
