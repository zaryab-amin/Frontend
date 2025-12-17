import { Box, Text, RingProgress, Group, Flex } from "@mantine/core";
import { DatePickerInput } from "@mantine/dates";

const ResultStatusChart = ({
  title = "Result Status",
  dateRange,
  passingRate = 0,
  passedStudents,
  failedStudents,
  onDateRangeChange,
}) => {
  // Legend item component for reusability
  const LegendItem = ({ color, label, value }) => (
    <Group spacing="xs" align="center">
      <Box w={16} h={2} style={{ backgroundColor: color }} />
      <Text size="sm" color="dimmed">
        {label}
      </Text>
      <Text size="sm" weight={600}>
        {value}
      </Text>
    </Group>
  );

  return (
    <Box className="bg-card rounded-2xl p-6 shadow-sm">
      <div className="flex justify-between items-start mb-8">
        <Text className="text-[19px] font-semibold text-[#383838]">
          {title}
        </Text>
        <DatePickerInput
          valueFormat="YYYY MMM DD"
          type="range"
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

      <Flex direction="column" align="center" gap="xl">
        {/* Ring Progress */}
        <Box pos="relative" style={{ width: 200, height: 200 }}>
          <RingProgress
            size={200}
            thickness={20}
            roundCaps
            sections={[
              { value: passingRate, color: "#40C057" }, // Passed - Green
              { value: 100 - passingRate, color: "#FA5252" }, // Failed - Red
            ]}
            label={
              <Box style={{ textAlign: "center" }}>
                <Text size="xl" weight={700}>
                  {passingRate}%
                </Text>
                <Text size="sm" color="dimmed">
                  Passing Rate
                </Text>
              </Box>
            }
          />
        </Box>

        {/* Legend */}
        <Flex direction="column" gap="md" mt="md">
          <LegendItem
            color="#40C057"
            label="Passed Attempts"
            value={passedStudents}
          />
          <LegendItem
            color="#FA5252"
            label="Failed Attempts"
            value={failedStudents}
          />
        </Flex>
      </Flex>
    </Box>
  );
};

export default ResultStatusChart;
