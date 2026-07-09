import {
  Box,
  Card,
  CardContent,
  Typography,
} from "@mui/material";

import TaskAltRoundedIcon from "@mui/icons-material/TaskAltRounded";

interface Props {

  title: string;

  subtitle: string;

  children: React.ReactNode;

}

const AuthLayout = ({
  title,
  subtitle,
  children,
}: Props) => {

  return (

    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background:
          "linear-gradient(135deg,#2563EB 0%,#1E40AF 100%)",
        p: 3,
      }}
    >

      <Card
        elevation={10}
        sx={{
          width: "100%",
          maxWidth: 460,
          borderRadius: 5,
        }}
      >

        <CardContent sx={{ p: 5 }}>

          <Box
            sx={{
              textAlign: "center",
              mb: 4,
            }}
          >

            <TaskAltRoundedIcon
              sx={{
                fontSize: 70,
                color: "#2563EB",
              }}
            />

            <Typography
              variant="h4"
              sx={{
                mt: 2,
                fontWeight: 800,
              }}
            >
              {title}
            </Typography>

            <Typography
              color="text.secondary"
              sx={{ mt: 1 }}
            >
              {subtitle}
            </Typography>

          </Box>

          {children}

        </CardContent>

      </Card>

    </Box>

  );

};

export default AuthLayout;