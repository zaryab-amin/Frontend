import { Card, Group, Text, Divider } from "@mantine/core";
import { IconArrowNarrowRight } from "@tabler/icons-react";
import { useNavigate } from "react-router-dom";

const StatCard = ({ image, count, title, nav }) => {
  const navigate = useNavigate();

  const handleNavigate = (nav) => {
    navigate(nav);
  };
  return (
    <Card
      className="bg-[var(--bgGrey)] rounded-2xl p-6"
      style={{ cursor: "pointer" }}
    >
      <Group position="apart">
        <img
          src={image}
          alt={title}
          width={45}
          height={45}
          style={{ filter: "brightness(1.2)" }} // Adjust for dark background
        />
        <div>
          <Text className="text-white text-2xl font-semibold">{count}</Text>
          <Text className="text-gray-300 text-sm font-normal">{title}</Text>
        </div>
      </Group>
      <Divider my="sm" style={{ borderColor: "#4b4b4b33", borderStyle: "dashed" }} />
      <Group
        className="flex justify-between cursor-pointer"
        onClick={() => handleNavigate(nav)}
      >
        <Text className="text-gray-300 text-sm font-normal">View Details</Text>
        <IconArrowNarrowRight stroke={1.5} color="#d1d5db" />
      </Group>
    </Card>
  );
};

export default StatCard;