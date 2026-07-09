import Grid from "@mui/material/Grid";

import HeroCard from "../../components/dashboard/HeroCard";
import StatsGrid from "../../components/dashboard/StatsGrid";
import ProductivityChart from "../../components/dashboard/ProductivityChart";
import RecentTasks from "../../components/dashboard/RecentTasks";

const Dashboard = () => {
  return (
    <>
      <HeroCard />

      <StatsGrid />

      <Grid
        container
        spacing={3}
        sx={{
          mt: 1,
        }}
      >
        <Grid size={{ xs: 12, lg: 8 }}>
          <ProductivityChart />
        </Grid>

        <Grid size={{ xs: 12, lg: 4 }}>
          <RecentTasks />
        </Grid>
      </Grid>
    </>
  );
};

export default Dashboard;