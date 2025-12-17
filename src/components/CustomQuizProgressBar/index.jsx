import React from "react";
import { Group, Progress } from "@mantine/core";

const CustomQuizProgressBarGroup = ({
  barsData,
  color = "blue",
  size = "xs",
  mt = "xs",
  gap = 5,
}) => {
  console.log("bar data----------->", barsData);
  return (
    <Group grow gap={gap} mt={mt}>
      {barsData.map((bar, index) => (
        <Progress
          key={index}
          size={size}
          color={color}
          value={bar.value}
          transitionDuration={0}
        />
      ))}
    </Group>
  );
};

export default CustomQuizProgressBarGroup;
