import Grid from "@mui/material/Grid";

import AssignmentRoundedIcon from "@mui/icons-material/AssignmentRounded";
import CheckCircleRoundedIcon from "@mui/icons-material/CheckCircleRounded";
import PendingActionsRoundedIcon from "@mui/icons-material/PendingActionsRounded";
import WarningAmberRoundedIcon from "@mui/icons-material/WarningAmber";
import PriorityHighRoundedIcon from "@mui/icons-material/PriorityHighRounded";
import TrendingUpRoundedIcon from "@mui/icons-material/TrendingUpRounded";

import DashboardCard from "./DashboardCard";
import { useDashboard } from "../../hooks/useDashboard";

const StatsGrid = () => {

  const {
    data,
    isLoading,
    isError,
  } = useDashboard();

  if (isLoading) {
    return <>Loading...</>;
  }

  if (isError || !data) {
    return <>Failed to load dashboard.</>;
  }

  return (
    <Grid
      container
      spacing={3}
    >
      {/* Total Tasks */}
      <Grid size={{ xs: 12, md: 6 }}>
        <DashboardCard
          title="Total Tasks"
          value={data.totalTasks}
          color="#2563EB"
          icon={<AssignmentRoundedIcon />}
          change="+18%"
          positive={true}
          subtitle="Total assigned tasks"
        />
      </Grid>

      {/* Completed */}
      <Grid size={{ xs: 12, md: 3 }}>
        <DashboardCard
          title="Completed"
          value={data.completedTasks}
          color="#22C55E"
          icon={<CheckCircleRoundedIcon />}
          change="+8%"
          positive={true}
          subtitle="Finished tasks"
        />
      </Grid>

      {/* Overdue */}
      <Grid size={{ xs: 12, md: 3 }}>
        <DashboardCard
          title="Overdue"
          value={data.overdueTasks}
          color="#EF4444"
          icon={<WarningAmberRoundedIcon />}
          change="-4%"
          positive={false}
          subtitle="Need attention"
        />
      </Grid>

      {/* In Progress */}
      <Grid size={{ xs: 12, md: 3 }}>
        <DashboardCard
          title="In Progress"
          value={data.inProgressTasks}
          color="#F59E0B"
          icon={<PendingActionsRoundedIcon />}
          change="+12%"
          positive={true}
          subtitle="Currently active"
        />
      </Grid>

      {/* Review */}
      <Grid size={{ xs: 12, md: 3 }}>
        <DashboardCard
          title="Review"
          value={data.reviewTasks}
          color="#8B5CF6"
          icon={<TrendingUpRoundedIcon />}
          change="+2%"
          positive={true}
          subtitle="Pending review"
        />
      </Grid>

      {/* High Priority */}
      <Grid size={{ xs: 12, md: 3 }}>
        <DashboardCard
          title="High Priority"
          value={data.highPriorityTasks}
          color="#DC2626"
          icon={<PriorityHighRoundedIcon />}
          change="+10%"
          positive={false}
          subtitle="Critical tasks"
        />
      </Grid>

      {/* Completion */}
      <Grid size={{ xs: 12, md: 3 }}>
        <DashboardCard
          title="Completion"
          value={`${Math.round(data.completionPercentage)}%`}
          color="#06B6D4"
          icon={<CheckCircleRoundedIcon />}
          change="+5%"
          positive={true}
          subtitle="Overall progress"
        />
      </Grid>
    </Grid>
  );
};

export default StatsGrid;