// src/components/Tables/QuizStatsTable.jsx
import { Table, Text } from "@mantine/core";

const CohortTable = ({
  data,
}) => {
  return (
    <div className="rounded-2xl p-1 lg:p-4">
      <div className="overflow-auto w-full custom-scrollbar">
        <Table
          verticalSpacing="sm"
          highlightOnHover
          className="border-separate w-full"
          style={{ borderCollapse: "separate", borderSpacing: "0 10px" }}
        >
          <thead className="bg-white bg-opacity-70 rounded-2xl">
            <tr>
              <th className="px-6 py-3 text-left text-gray-500 font-medium text-sm rounded-l-2xl">
                Total Users
              </th>
              <th className="px-6 py-3 text-left text-gray-500 font-medium text-sm">
                Lowest Score
              </th>
              <th className="px-6 py-3 text-left text-gray-500 font-medium text-sm">
                Highest Score
              </th>
              <th className="px-6 py-3 text-left text-gray-500 font-medium text-sm">
                Average Score
              </th>
              <th className="px-6 py-3 text-left text-gray-500 font-medium text-sm rounded-r-2xl">
                Median Score
              </th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-b-[1px] border-gray-200">
              <td className="py-4 px-6">
                <Text size="sm" weight={500} className="text-textColor">
                  {data?.totalUsers}
                </Text>
              </td>
              <td className="py-4 px-6">
                <Text size="sm" weight={500} className="text-textColor">
                  {data?.lowestScore}
                </Text>
              </td>
              <td className="py-4 px-6">
                <Text size="sm" weight={500} className="text-textColor">
                  {data?.highestScore}
                </Text>
              </td>
              <td className="py-4 px-6">
                <Text size="sm" weight={500} className="text-textColor">
                  {data?.averageScore}
                </Text>
              </td>
              <td className="py-4 px-6">
                <Text size="sm" weight={500} className="text-textColor">
                  {data?.medianScore}
                </Text>
              </td>
            </tr>
          </tbody>
        </Table>
      </div>
    </div>
  );
};

export default CohortTable;
