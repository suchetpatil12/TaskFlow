import { Outlet } from "react-router-dom";

import {
  Box,
  Card,
  CardContent,
} from "@mui/material";

const AuthLayout = () => {

  return (

    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background:
          "linear-gradient(135deg,#2563EB 0%,#1E3A8A 100%)",
        p: 3,
      }}
    >

      <Card
        elevation={12}
        sx={{
          width: "100%",
          maxWidth: 520,
          borderRadius: 5,
          overflow: "hidden",
        }}
      >

        <CardContent
          sx={{
            p: 5,
          }}
        >

          <Outlet />

        </CardContent>

      </Card>

    </Box>

  );

};

export default AuthLayout;