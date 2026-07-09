import {
  Box,
  Grid,
  Typography,
} from "@mui/material";

import ProductivityChart from "../../components/dashboard/ProductivityChart";
import StatsGrid from "../../components/dashboard/StatsGrid";

const Analytics = () => {

  return (

    <Box>

      <Typography
        variant="h4"
        sx={{
          fontWeight: 800,
          mb: 4,
        }}
      >
        Analytics
      </Typography>

      <StatsGrid />

      <Grid
        container
        spacing={3}
        sx={{
          mt: 2,
        }}
      >

        <Grid size={{ xs: 12 }}>

          <ProductivityChart />

        </Grid>

      </Grid>

    </Box>

  );

};

export default Analytics;