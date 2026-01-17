import React from "react";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

const COLORS = ["#f44336", "#ff9800", "#2196f3", "#4caf50"];

export default function BugStatusChart({ data }) {
  const chartData = [
    { name: "Open", value: data?.Open || 0 },
    { name: "In Progress", value: data?.["In Progress"] || 0 },
    { name: "Resolved", value: data?.Resolved || 0 },
    { name: "Closed", value: data?.Closed || 0 },
  ].filter(item => item.value > 0);
  return (
    <ResponsiveContainer width="100%" height={300}>
      <PieChart>
        <Pie
          data={chartData}
          cx="50%"
          cy="50%"
          outerRadius={100}
          label
          dataKey="value"
        >
          {chartData.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
          ))}
        </Pie>
        <Tooltip />
        <Legend />
      </PieChart>
    </ResponsiveContainer>
  );
}
