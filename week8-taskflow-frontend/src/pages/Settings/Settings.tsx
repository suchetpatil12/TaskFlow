import {
  Box,
  Card,
  CardContent,
  Divider,
  Switch,
  Typography,
} from "@mui/material";

const Settings = () => {

  return (

    <Box>

      <Typography
        variant="h4"
        sx={{
          fontWeight: 800,
          mb: 4,
        }}
      >
        Settings
      </Typography>

      <Card>

        <CardContent>

          <Typography
            variant="h6"
            gutterBottom
          >
            Preferences
          </Typography>

          <Divider sx={{ mb: 3 }} />

          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              mb: 3,
            }}
          >

            <Typography>
              Email Notifications
            </Typography>

            <Switch defaultChecked />

          </Box>

          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
            }}
          >

            <Typography>
              Dark Mode
            </Typography>

            <Switch />

          </Box>

        </CardContent>

      </Card>

    </Box>

  );

};

export default Settings;