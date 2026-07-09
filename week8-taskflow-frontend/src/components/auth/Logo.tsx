import TaskAltRoundedIcon from "@mui/icons-material/TaskAltRounded";
import { Box, Typography } from "@mui/material";

const Logo = () => {
  return (
    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        gap: 2,
        mb: 4,
      }}
    >
      <Box
        sx={{
          width: 52,
          height: 52,
          borderRadius: "16px",
          background:
            "linear-gradient(135deg,#2563EB,#4F46E5)",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          color: "#fff",
        }}
      >
        <TaskAltRoundedIcon fontSize="medium" />
      </Box>

      <Typography
        variant="h4"
        sx={{ fontWeight: 800 }}
      >
        TaskFlow
      </Typography>
    </Box>
  );
};

export default Logo;