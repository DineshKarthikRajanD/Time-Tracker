import React from "react";
import { Pie } from "react-chartjs-2";
import { Chart as ChartJS, Legend, Tooltip, ArcElement } from "chart.js";

ChartJS.register(Legend, Tooltip, ArcElement);

interface Props {
  data: { activity: string; hours: number }[];
}

const TimeChart = ({ data }: Props) => {
  const chartData = {
    labels: data.map((d) => d.activity),
    datasets: [
      {
        label: "Hours",
        data: data.map((d) => d.hours),
        backgroundColor: [
          "rgba(255, 99, 132, 0.6)",
          "rgba(54, 162, 235, 0.6)",
          "rgba(255, 206, 86, 0.6)",
          "rgba(75, 192, 192, 0.6)",
          "rgba(153, 102, 255, 0.6)",
        ],
        borderWidth: 1,
      },
    ],
  };
  return <Pie data={chartData} />;
};

export default TimeChart;
