import {
  Card,
  CardContent,
  Typography,
} from "@mui/material";

import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
} from "recharts";

import { useDashboard } from "../../hooks/useDashboard";

const COLORS = [
  "#3B82F6",
  "#F59E0B",
  "#8B5CF6",
  "#22C55E",
];

const ProductivityChart = () => {

  const { data, isLoading } = useDashboard();

  if (isLoading || !data) {
    return (
      <Card
        elevation={0}
        sx={{
          borderRadius: 5,
          border: "1px solid #E2E8F0",
        }}
      >
        <CardContent>
          Loading...
        </CardContent>
      </Card>
    );
  }

  const chartData = [
    {
      name: "Todo",
      value: data.todoTasks,
    },
    {
      name: "In Progress",
      value: data.inProgressTasks,
    },
    {
      name: "Review",
      value: data.reviewTasks,
    },
    {
      name: "Completed",
      value: data.completedTasks,
    },
  ];

  return (
    <Card
      elevation={0}
      sx={{
        borderRadius: 5,
        border: "1px solid #E2E8F0",
      }}
    >
      <CardContent>

        <Typography
          variant="h6"
          sx={{
            fontWeight: 700,
            mb: 3,
          }}
        >
          Task Status Overview
        </Typography>

        <ResponsiveContainer
          width="100%"
          height={340}
        >
          <PieChart>

            <Pie
              data={chartData}
              dataKey="value"
              nameKey="name"
              outerRadius={110}
              label
            >

              {chartData.map((_, index) => (

                <Cell
                  key={index}
                  fill={COLORS[index]}
                />

              ))}

            </Pie>

            <Tooltip />

            <Legend />

          </PieChart>
        </ResponsiveContainer>

      </CardContent>
    </Card>
  );

};

export default ProductivityChart;