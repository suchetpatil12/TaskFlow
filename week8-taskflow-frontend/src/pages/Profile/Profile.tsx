import {
  Avatar,
  Box,
  Card,
  CardContent,
  Chip,
  Divider,
  Grid,
  Typography,
} from "@mui/material";

import PersonRoundedIcon from "@mui/icons-material/PersonRounded";
import EmailRoundedIcon from "@mui/icons-material/EmailRounded";
import AdminPanelSettingsRoundedIcon from "@mui/icons-material/AdminPanelSettingsRounded";

const Profile = () => {

  const fullName =
    localStorage.getItem("fullName") ?? "User";

  const email =
    localStorage.getItem("email") ?? "-";

  const role =
    localStorage.getItem("role") ?? "USER";

  const initial =
    fullName.charAt(0).toUpperCase();

  return (

    <Box>

      <Typography
        variant="h4"
        sx={{ fontWeight: 800, mb: 4 }}
      >
        My Profile
      </Typography>

      <Card
        elevation={0}
        sx={{
          borderRadius: 4,
          border: "1px solid #E2E8F0",
        }}
      >

        <CardContent sx={{ p: 5 }}>

          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 3,
              mb: 4,
            }}
          >

            <Avatar
              sx={{
                width: 90,
                height: 90,
                fontSize: 36,
                bgcolor: "#2563EB",
              }}
            >
              {initial}
            </Avatar>

            <Box>

              <Typography
                variant="h5"
                sx={{ fontWeight: 700 }}
              >
                {fullName}
              </Typography>

              <Typography color="text.secondary">
                {email}
              </Typography>

              <Chip
                label={role}
                color={
                  role === "ADMIN"
                    ? "error"
                    : "primary"
                }
                sx={{ mt: 1 }}
              />

            </Box>

          </Box>

          <Divider sx={{ mb: 4 }} />

          <Grid
            container
            spacing={3}
          >

            <Grid size={{ xs: 12, md: 4 }}>

              <Card
                variant="outlined"
                sx={{
                  borderRadius: 3,
                }}
              >

                <CardContent>

                  <PersonRoundedIcon
                    color="primary"
                  />

                  <Typography
                    color="text.secondary"
                    sx={{ mt: 1 }}
                  >
                    Full Name
                  </Typography>

                  <Typography
                    sx={{ fontWeight: 700 }}
                  >
                    {fullName}
                  </Typography>

                </CardContent>

              </Card>

            </Grid>

            <Grid size={{ xs: 12, md: 4 }}>

              <Card
                variant="outlined"
                sx={{
                  borderRadius: 3,
                }}
              >

                <CardContent>

                  <EmailRoundedIcon
                    color="primary"
                  />

                  <Typography
                    color="text.secondary"
                    sx={{ mt: 1 }}
                  >
                    Email
                  </Typography>

                  <Typography
                    sx={{ fontWeight: 700 }}
                  >
                    {email}
                  </Typography>

                </CardContent>

              </Card>

            </Grid>

            <Grid size={{ xs: 12, md: 4 }}>

              <Card
                variant="outlined"
                sx={{
                  borderRadius: 3,
                }}
              >

                <CardContent>

                  <AdminPanelSettingsRoundedIcon
                    color="primary"
                  />

                  <Typography
                    color="text.secondary"
                    sx={{ mt: 1 }}
                  >
                    Role
                  </Typography>

                  <Typography
                    sx={{ fontWeight: 700 }}
                  >
                    {role}
                  </Typography>

                </CardContent>

              </Card>

            </Grid>

          </Grid>

        </CardContent>

      </Card>

    </Box>

  );

};

export default Profile;