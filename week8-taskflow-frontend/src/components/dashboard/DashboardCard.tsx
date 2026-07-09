import {
  Avatar,
  Box,
  Card,
  CardContent,
  Chip,
  Typography,
} from "@mui/material";

import TrendingUpRoundedIcon from "@mui/icons-material/TrendingUpRounded";
import TrendingDownRoundedIcon from "@mui/icons-material/TrendingDownRounded";
import TaskAltRoundedIcon from "@mui/icons-material/TaskAltRounded";

interface Props {
  title: string;
  value: string | number;
  color?: string;
  icon?: React.ReactNode;
  change?: string;
  positive?: boolean;
  subtitle?: string;
}

const DashboardCard = ({
  title,
  value,
  color = "#2563EB",
  icon = <TaskAltRoundedIcon />,
  change = "+12%",
  positive = true,
  subtitle = "vs last week",
}: Props) => {
  return (
    <Card
      elevation={0}
      sx={{
        height: "100%",
        borderRadius: 5,
        border: "1px solid #E2E8F0",
        boxShadow: "0 8px 30px rgba(15,23,42,.06)",
        transition: "all .25s ease",

        "&:hover": {
          transform: "translateY(-6px)",
          boxShadow: "0 20px 45px rgba(37,99,235,.14)",
        },
      }}
    >
      <CardContent sx={{ p: 3 }}>
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-start",
          }}
        >
          <Box>
            <Typography
              variant="body2"
              color="text.secondary"
              sx={{
                fontWeight: 700,
                letterSpacing: 0.3,
              }}
            >
              {title}
            </Typography>

            <Typography
              variant="h3"
              sx={{
                mt: 2,
                fontWeight: 800,
              }}
            >
              {value}
            </Typography>
          </Box>

          <Avatar
            sx={{
              bgcolor: `${color}20`,
              color,
              width: 58,
              height: 58,
            }}
          >
            {icon}
          </Avatar>
        </Box>

        <Box
          sx={{
            mt: 3,
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <Chip
            size="small"
            icon={
              positive ? (
                <TrendingUpRoundedIcon />
              ) : (
                <TrendingDownRoundedIcon />
              )
            }
            label={change}
            color={positive ? "success" : "error"}
          />

          <Typography
            variant="body2"
            color="text.secondary"
          >
            {subtitle}
          </Typography>
        </Box>
      </CardContent>
    </Card>
  );
};

export default DashboardCard;