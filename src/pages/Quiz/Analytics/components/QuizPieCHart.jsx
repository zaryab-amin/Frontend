import React, { useState } from "react";
import { VictoryPie, VictoryLegend } from "victory";
import "tailwindcss/tailwind.css";

const QuizPieChart = ({ resultData }) => {
  const [activeIndex, setActiveIndex] = useState(null);

  const handleClick = (_, index) => {
    setActiveIndex(index);
  };

  const data = resultData.map(({ label, percentage }) => ({
    x: label,
    y: parseFloat(percentage),
  }));

  return (
    <div className="sm:w-[350px] md:w-[450px] sm:mx-0mx-auto mt-[5%]">
      <VictoryPie
        data={data}
        colorScale={["#0AB97A", "#FEAF64"]}
        labelRadius={100}
        innerRadius={90}
        style={{ labels: { fill: "white", fontSize: 18 } }}
      />
      <VictoryLegend
        x={155}
        y={1}
        orientation="horizontal"
        gutter={10}
        style={{ labels: { fontSize: 13 } }}
        data={data.map(({ x }) => ({ name: x }))}
        colorScale={["#0AB97A", "#FEAF64"]}
        onClick={handleClick}
        itemsPerRow={2}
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

export default QuizPieChart;
