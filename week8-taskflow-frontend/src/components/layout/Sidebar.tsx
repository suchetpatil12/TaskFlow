import {
  Avatar,
  Box,
  Divider,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Typography,
} from "@mui/material";

import DashboardRoundedIcon from "@mui/icons-material/DashboardRounded";
import AssignmentRoundedIcon from "@mui/icons-material/AssignmentRounded";
import PersonRoundedIcon from "@mui/icons-material/PersonRounded";
import AnalyticsRoundedIcon from "@mui/icons-material/AnalyticsRounded";
import SettingsRoundedIcon from "@mui/icons-material/SettingsRounded";
import LogoutRoundedIcon from "@mui/icons-material/LogoutRounded";
import TaskAltRoundedIcon from "@mui/icons-material/TaskAltRounded";
import CalendarMonthRoundedIcon from "@mui/icons-material/CalendarMonthRounded";
import GroupsRoundedIcon from "@mui/icons-material/GroupsRounded";
import { NavLink, useNavigate } from "react-router-dom";
import { logout } from "../../utils/auth";

const managementMenu = [
  {
    text: "Dashboard",
    icon: <DashboardRoundedIcon />,
    path: "/dashboard",
  },
  {
    text: "Tasks",
    icon: <AssignmentRoundedIcon />,
    path: "/tasks",
  },
  {
    text: "Calendar",
    icon: <CalendarMonthRoundedIcon />,
    path: "/calendar",
  },
  {
    text: "Team",
    icon: <GroupsRoundedIcon />,
    path: "/team",
  },
];

const accountMenu = [
  {
    text: "Profile",
    icon: <PersonRoundedIcon />,
    path: "/profile",
  },
  {
    text: "Analytics",
    icon: <AnalyticsRoundedIcon />,
    path: "/analytics",
  },
  {
    text: "Settings",
    icon: <SettingsRoundedIcon />,
    path: "/settings",
  },
];

const Sidebar = () => {

  const navigate = useNavigate();

  const fullName =
    localStorage.getItem("fullName") ?? "User";

  const role =
    localStorage.getItem("role") ?? "USER";

  const initial =
    fullName.charAt(0).toUpperCase();

  const handleLogout = () => {

  logout();

  navigate("/login", { replace: true });

};

  return (

    <Box
      sx={{
        width: 300,
        height: "100vh",
        bgcolor: "#FFFFFF",
        borderRight: "1px solid #E5E7EB",
        display: "flex",
        flexDirection: "column",
      }}
    >

      {/* Logo */}

      <Box
        sx={{
          px: 3,
          py: 3,
          display: "flex",
          alignItems: "center",
          gap: 2,
        }}
      >

        <Avatar
          sx={{
            width: 48,
            height: 48,
            bgcolor: "#2563EB",
          }}
        >
          <TaskAltRoundedIcon />
        </Avatar>

        <Box>

          <Typography
            sx={{
              fontWeight: 800,
              fontSize: 24,
            }}
          >
            TaskFlow
          </Typography>

          <Typography
            variant="body2"
            color="text.secondary"
          >
            Productivity Suite
          </Typography>

        </Box>

      </Box>

      <Divider />

      {/* User */}

      <Box sx={{ p: 2.5 }}>

        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 2,
            p: 2,
            borderRadius: 4,
            bgcolor: "#F8FAFC",
            border: "1px solid #E2E8F0",
          }}
        >

          <Avatar
            sx={{
              width: 54,
              height: 54,
              bgcolor: "#2563EB",
            }}
          >
            {initial}
          </Avatar>

          <Box>

            <Typography
              sx={{
                fontWeight: 700,
              }}
            >
              {fullName}
            </Typography>

            <Typography
              variant="body2"
              color="text.secondary"
            >
              {role}
            </Typography>

          </Box>

        </Box>

      </Box>

      {/* MANAGEMENT */}

      <Typography
        sx={{
          px: 3,
          pb: 1,
          fontSize: 13,
          fontWeight: 700,
          letterSpacing: 1.2,
          color: "#94A3B8",
        }}
      >
        MANAGEMENT
      </Typography>

      <List sx={{ px: 2 }}>

        {managementMenu.map((item) => (

          <ListItemButton
            key={item.text}
            component={NavLink}
            to={item.path}
            sx={{
              borderRadius: 3,
              mb: 1,
              py: 1.5,

              "& .MuiListItemIcon-root": {
                color: "#64748B",
                minWidth: 42,
              },

              "&:hover": {
                bgcolor: "#F1F5F9",
                transform: "translateX(4px)",
              },

              "&.active": {
                bgcolor: "#EEF4FF",
                color: "#2563EB",
                borderLeft: "4px solid #2563EB",

                "& .MuiListItemIcon-root": {
                  color: "#2563EB",
                },

                "& .MuiTypography-root": {
                  fontWeight: 700,
                },
              },
            }}
          >

            <ListItemIcon>

              {item.icon}

            </ListItemIcon>

            <ListItemText primary={item.text} />

          </ListItemButton>

        ))}

      </List>

      {/* ACCOUNT */}

      <Typography
        sx={{
          px: 3,
          pt: 2,
          pb: 1,
          fontSize: 13,
          fontWeight: 700,
          letterSpacing: 1.2,
          color: "#94A3B8",
        }}
      >
        ACCOUNT
      </Typography>

      <List sx={{ px: 2 }}>

        {accountMenu.map((item) => (

          <ListItemButton
            key={item.text}
            component={NavLink}
            to={item.path}
            sx={{
              borderRadius: 3,
              mb: 1,
              py: 1.5,

              "& .MuiListItemIcon-root": {
                color: "#64748B",
                minWidth: 42,
              },

              "&:hover": {
                bgcolor: "#F1F5F9",
                transform: "translateX(4px)",
              },

              "&.active": {
                bgcolor: "#EEF4FF",
                color: "#2563EB",
                borderLeft: "4px solid #2563EB",

                "& .MuiListItemIcon-root": {
                  color: "#2563EB",
                },

                "& .MuiTypography-root": {
                  fontWeight: 700,
                },
              },
            }}
          >

            <ListItemIcon>

              {item.icon}

            </ListItemIcon>

            <ListItemText primary={item.text} />

          </ListItemButton>

        ))}

      </List>

      <Box sx={{ flexGrow: 1 }} />

      <Divider />

      {/* Logout */}

      <Box sx={{ p: 2 }}>

        <ListItemButton
          onClick={handleLogout}
          sx={{
            borderRadius: 3,
            py: 1.5,

            "&:hover": {
              bgcolor: "#FEF2F2",
              color: "#DC2626",

              "& .MuiListItemIcon-root": {
                color: "#DC2626",
              },
            },
          }}
        >

          <ListItemIcon>

            <LogoutRoundedIcon />

          </ListItemIcon>

          <ListItemText primary="Logout" />

        </ListItemButton>

      </Box>

    </Box>

  );

};

export default Sidebar;