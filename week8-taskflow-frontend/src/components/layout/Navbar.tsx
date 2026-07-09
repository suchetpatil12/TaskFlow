import {
  AppBar,
  Avatar,
  Badge,
  Box,
  IconButton,
  InputAdornment,
  Paper,
  TextField,
  Toolbar,
  Typography,
} from "@mui/material";

import SearchRoundedIcon from "@mui/icons-material/SearchRounded";
import NotificationsNoneRoundedIcon from "@mui/icons-material/NotificationsNoneRounded";
import DarkModeRoundedIcon from "@mui/icons-material/DarkModeRounded";
import KeyboardCommandKeyRoundedIcon from "@mui/icons-material/KeyboardCommandKeyRounded";
import ExpandMoreRoundedIcon from "@mui/icons-material/ExpandMoreRounded";

const Navbar = () => {
  return (
    <AppBar
      position="sticky"
      elevation={0}
      sx={{
        bgcolor: "#fff",
        borderBottom: "1px solid #E5E7EB",
      }}
    >
      <Toolbar
        sx={{
          justifyContent: "space-between",
          minHeight: 80,
          px: 4,
        }}
      >
        {/* Search */}

        <Paper
          elevation={0}
          sx={{
            width: 600,
            borderRadius: 10,
            border: "1px solid #E5E7EB",
            bgcolor: "#F8FAFC",
          }}
        >
          <TextField
            fullWidth
            placeholder="Search tasks, projects..."
            variant="standard"
            slotProps={{
              input: {
                disableUnderline: true,
                startAdornment: (
                  <InputAdornment position="start">
                    <SearchRoundedIcon />
                  </InputAdornment>
                ),
                endAdornment: (
                  <InputAdornment position="end">
                    <KeyboardCommandKeyRoundedIcon
                      sx={{
                        color: "#94A3B8",
                      }}
                    />
                  </InputAdornment>
                ),
              },
            }}
            sx={{
              px: 2,
              py: 0.7,
            }}
          />
        </Paper>

        {/* Right Side */}

        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 3,
          }}
        >
          <IconButton>
            <DarkModeRoundedIcon />
          </IconButton>

          <IconButton>
            <Badge
              color="error"
              variant="dot"
            >
              <NotificationsNoneRoundedIcon />
            </Badge>
          </IconButton>

          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 2,
              cursor: "pointer",
            }}
          >
            <Avatar
              sx={{
                bgcolor: "#2563EB",
                width: 46,
                height: 46,
              }}
            >
              S
            </Avatar>

            <Box>
              <Typography
                sx={{
                  fontWeight: 700,
                }}
              >
                Suchet Patil
              </Typography>

              <Typography
                variant="body2"
                color="text.secondary"
              >
                Administrator
              </Typography>
            </Box>

            <ExpandMoreRoundedIcon />
          </Box>
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default Navbar;