import {
  Box,
  Button,
  LinearProgress,
  Stack,
  Typography,
} from "@mui/material";

import AddRoundedIcon from "@mui/icons-material/AddRounded";
import AssignmentRoundedIcon from "@mui/icons-material/AssignmentRounded";

import { useNavigate } from "react-router-dom";
import { useDashboard } from "../../hooks/useDashboard";

const HeroCard = () => {

  const navigate = useNavigate();

  const { data } = useDashboard();

  const fullName =
    localStorage.getItem("fullName") ?? "User";

  const completion =
    data?.completionPercentage ?? 0;

  return (

    <Box
      sx={{
        background:
          "linear-gradient(135deg,#2563EB 0%,#4F46E5 100%)",
        borderRadius: 6,
        p: 5,
        color: "#fff",
        mb: 4,
        overflow: "hidden",
        position: "relative",
      }}
    >

      {/* Decorative Circle */}

      <Box
        sx={{
          position: "absolute",
          width: 220,
          height: 220,
          borderRadius: "50%",
          bgcolor: "rgba(255,255,255,.08)",
          top: -70,
          right: -70,
        }}
      />

      <Typography
        variant="h4"
        sx={{
          fontWeight: 800,
        }}
      >
        👋 Welcome Back, {fullName}
      </Typography>

      <Typography
        sx={{
          mt: 1,
          color: "rgba(255,255,255,.85)",
          maxWidth: 560,
        }}
      >
        Stay organized, manage your tasks efficiently and
        boost your productivity with TaskFlow.
      </Typography>

      <Typography
        sx={{
          mt: 4,
          mb: 1,
          fontWeight: 700,
        }}
      >
        Overall Task Completion
      </Typography>

      <LinearProgress
        variant="determinate"
        value={completion}
        sx={{
          height: 12,
          borderRadius: 10,
          bgcolor: "rgba(255,255,255,.20)",

          "& .MuiLinearProgress-bar": {
            bgcolor: "#fff",
          },
        }}
      />

      <Typography
        sx={{
          mt: 1,
          fontWeight: 700,
        }}
      >
        {completion.toFixed(0)}%
      </Typography>

      <Stack
        direction="row"
        spacing={2}
        sx={{
          mt: 4,
        }}
      >

        <Button
          variant="contained"
          startIcon={<AddRoundedIcon />}
          onClick={() => navigate("/tasks")}
          sx={{
            bgcolor: "#fff",
            color: "#2563EB",
            borderRadius: 3,
            textTransform: "none",
            fontWeight: 700,

            "&:hover": {
              bgcolor: "#F8FAFC",
            },
          }}
        >
          Create Task
        </Button>

        <Button
          variant="outlined"
          startIcon={<AssignmentRoundedIcon />}
          onClick={() => navigate("/tasks")}
          sx={{
            color: "#fff",
            borderColor: "rgba(255,255,255,.5)",
            borderRadius: 3,
            textTransform: "none",

            "&:hover": {
              borderColor: "#fff",
              bgcolor: "rgba(255,255,255,.08)",
            },
          }}
        >
          View Tasks
        </Button>

      </Stack>

    </Box>

  );

};

export default HeroCard;