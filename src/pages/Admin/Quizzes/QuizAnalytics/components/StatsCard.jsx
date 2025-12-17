import Icon from "@ant-design/icons";
import { Paper, Text, Group, Box, Image } from "@mantine/core";

export const StatCard = ({ title, value, icon, color = "blue" }) => {
  return (
    <Box className="bg-card p-[8%] rounded-2xl">
      <Box className="flex space-x-4">
        <Image src={icon} />
        <div>
          <Text className="text-[23px] text-[#383838] font-semibold">
            {value}
          </Text>
          <Text className="text-[14px] text-[#4A5068] font-normal">
            {title}
          </Text>
        </div>
      </Box>
    </Box>
  );
};
