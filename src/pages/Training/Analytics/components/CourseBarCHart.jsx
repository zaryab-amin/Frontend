import React from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

const CourseBarChart = ({ data }) => {
  return (
    <div style={{ width: "100%", height: 400 }}>
      <div className="flex justify-center item-center sm:my-[3%] md:my-[2%]">
        <p className="font-bold  text-cardText sm:text-[14px] md:text-[22px]">
          What stage of course completion are learners in?
        </p>
      </div>
      <ResponsiveContainer>
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="range" />
          <YAxis />
          <Tooltip />
          <Legend />
          <Bar dataKey="count" fill="#8884d8" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default CourseBarChart;
