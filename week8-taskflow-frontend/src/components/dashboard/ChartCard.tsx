import {
  Box,
  Card,
  CardContent,
  Typography,
} from "@mui/material";

const ChartCard = () => {
  return (
    <Card
      elevation={0}
      sx={{
        mt: 4,
        borderRadius: 5,
        border: "1px solid #E2E8F0",
      }}
    >
      <CardContent>
        <Typography
          variant="h6"
          sx={{ fontWeight: 700 }}
        >
          Productivity Overview
        </Typography>

        <Box
          sx={{
            height: 320,
            mt: 3,
            bgcolor: "#F8FAFC",
            borderRadius: 3,
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            color: "#94A3B8",
          }}
        >
          Chart Coming Soon 📈
        </Box>
      </CardContent>
    </Card>
  );
};

export default ChartCard;