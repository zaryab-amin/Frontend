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

const QuizBarChart = ({ data }) => {
  return (
    <>
      <div className="w-[100%] h-[400px] sm:mx-0 md:mx-auto mt-20">
        <ResponsiveContainer>
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Bar
              dataKey="count"
              fill="#0AB97A"
              barSize={12}
              radius={[5, 5, 0, 0]}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
      <div className="flex justify-center item-center my-[2%]">
        <p className="font-bold text-[18px] text-cardText">
          Quiz Attempts per month
        </p>
      </div>
    </>
  );
};

export default QuizBarChart;
