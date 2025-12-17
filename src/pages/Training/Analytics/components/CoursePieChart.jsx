import React, { useState } from "react";
import { VictoryPie, VictoryLegend } from "victory";
import "tailwindcss/tailwind.css";

const CoursePieChart = ({ resultData }) => {
  const [activeIndex, setActiveIndex] = useState(null);

  const handleClick = (_, index) => {
    setActiveIndex(index);
  };

  const data = [
    { x: "Completed", y: resultData?.completed },
    { x: "Not Completed", y: resultData?.notCompleted },
  ];

  return (
    <div className="w-[450px] mx-auto mt-[1%]">
      <VictoryPie
        data={data}
        colorScale={["#0AB97A", "#FEAF64"]}
        labelRadius={40}
        style={{ labels: { fill: "white", fontSize: 15 } }}
      />
      <VictoryLegend
        x={50}
        y={0}
        orientation="horizontal"
        gutter={20}
        style={{ labels: { fontSize: 15 } }}
        data={data.map(({ x }) => ({ name: x }))}
        colorScale={["#0AB97A", "#FEAF64"]}
        onClick={handleClick}
        itemsPerRow={3}
        containerComponent={
          <svg
            onClick={() => setActiveIndex(null)}
            style={{ cursor: "pointer" }}
          />
        }
      />
    </div>
  );
};

export default CoursePieChart;
